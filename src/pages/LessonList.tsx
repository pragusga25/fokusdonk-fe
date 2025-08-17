import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Play, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FokusDonkLogo } from '@/components/FokusDonkLogo';
import { ProgressBar } from '@/components/ProgressBar';
import { XPDisplay } from '@/components/XPDisplay';
import { StreakDisplay } from '@/components/StreakDisplay';
import { api, Lesson, UserProfile } from '@/services/api';

export default function LessonList() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [lessonsData, profileData] = await Promise.all([
          api.getLessons(),
          api.getProfile(),
        ]);
        setLessons(lessonsData);
        setProfile(profileData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your lessons...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-card border-b shadow-card sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center justify-between">
          <FokusDonkLogo />
          <Link to="/profile">
            <Button variant="ghost" size="sm">
              Profile
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Bar */}
      {profile && (
        <div className="max-w-md mx-auto px-4 py-4 bg-card/50 border-b">
          <div className="flex items-center justify-between mb-3">
            <XPDisplay xp={profile.totalXP} size="md" />
            <StreakDisplay
              current={profile.currentStreak}
              best={profile.bestStreak}
            />
          </div>
          <ProgressBar
            progress={profile.progress}
            showLabel
            animated={false}
            label="Problem Progress (Problems Answered / Total Problems)"
          />
        </div>
      )}

      {/* Lessons */}
      <div className="max-w-md mx-auto px-4 py-6 space-y-4">
        <h2 className="text-2xl font-bold mb-6">Your Lessons</h2>

        {lessons.map((lesson) => {
          const isCompleted = lesson.progress >= 1.0;
          const hasProgress = lesson.progress > 0;

          return (
            <Card
              key={lesson.id}
              className="shadow-card hover:shadow-button transition-smooth cursor-pointer"
              onClick={() => navigate(`/lesson/${lesson.id}`)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  {/* Lesson Icon */}
                  <div
                    className={`
                    w-12 h-12 rounded-xl flex items-center justify-center transition-smooth
                    ${
                      isCompleted
                        ? 'bg-gradient-success'
                        : hasProgress
                        ? 'bg-gradient-primary'
                        : 'bg-gradient-primary'
                    }
                  `}
                  >
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-secondary-foreground" />
                    ) : (
                      <Play className="w-6 h-6 text-primary-foreground" />
                    )}
                  </div>

                  {/* Lesson Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg leading-tight mb-1">
                      {lesson.title}
                    </h3>
                    {lesson.description && (
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                        {lesson.description}
                      </p>
                    )}

                    {/* Progress */}
                    {hasProgress && !isCompleted && (
                      <ProgressBar
                        progress={lesson.progress}
                        className="mb-2"
                        animated={false}
                        showLabel
                        label={`Best Score Progress`}
                      />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
