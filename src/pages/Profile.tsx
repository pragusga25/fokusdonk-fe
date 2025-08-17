import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Trophy, Target, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FokusDonkLogo } from '@/components/FokusDonkLogo';
import { XPDisplay } from '@/components/XPDisplay';
import { StreakDisplay } from '@/components/StreakDisplay';
import { ProgressBar } from '@/components/ProgressBar';
import { api, UserProfile } from '@/services/api';

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const profileData = await api.getProfile();
        setProfile(profileData);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Failed to load profile</p>
          <Button onClick={() => navigate('/')} className="mt-4">
            Return Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-card border-b shadow-card sticky top-0 z-10">
        <div className="max-w-md mx-auto px-4 py-4 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <FokusDonkLogo />
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-6 space-y-6">
        {/* Profile Header */}
        <Card className="shadow-card">
          <CardContent className="p-6 text-center">
            <div className="bg-gradient-primary w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center">
              <User className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold mb-2">Math Explorer</h1>
            <p className="text-muted-foreground mb-4">
              Level {Math.floor(profile.totalXP / 100) + 1} • Member since today
            </p>
            <XPDisplay xp={profile.totalXP} size="lg" className="mx-auto" />
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Current Streak */}
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4 text-accent" />
                Current Streak
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <StreakDisplay
                current={profile.currentStreak}
                best={profile.bestStreak}
                className="justify-center"
              />
            </CardContent>
          </Card>

          {/* Best Streak */}
          <Card className="shadow-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Trophy className="w-4 h-4 text-xp" />
                Best Streak
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="text-center">
                <div className="text-2xl font-bold text-xp">
                  {profile.bestStreak}
                </div>
                <div className="text-xs text-muted-foreground">days</div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Overall Progress */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Overall Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Problem Completion</span>
                <span className="text-sm text-muted-foreground">
                  {Math.round(profile.progress * 100)}%
                </span>
              </div>
              <ProgressBar progress={profile.progress} animated={false} />
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Lessons Completed
              </span>
              <span className="font-semibold">{profile.lessonCompleted}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Lessons In Progress
              </span>
              <span className="font-semibold">{profile.lessonInProgress}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Lessons Not Started
              </span>
              <span className="font-semibold">{profile.lessonNotStarted}</span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Total XP Earned
              </span>
              <span className="font-semibold">
                {profile.totalXP.toLocaleString()}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-xp" />
              Recent Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {profile.lessonCompleted > 0 && (
              <div className="flex items-center gap-3 p-3 bg-secondary/10 rounded-lg">
                <div className="w-10 h-10 bg-gradient-success rounded-full flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-secondary-foreground" />
                </div>
                <div>
                  <div className="font-medium">
                    {profile.lessonCompleted === 1
                      ? 'First Lesson Complete!'
                      : `${profile.lessonCompleted} Lessons Complete!`}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {profile.lessonCompleted === 1
                      ? 'You completed your first lesson!'
                      : `You have completed ${profile.lessonCompleted} lessons!`}
                  </div>
                </div>
              </div>
            )}

            {profile.currentStreak > 0 && (
              <div className="flex items-center gap-3 p-3 bg-accent/10 rounded-lg">
                <div className="w-10 h-10 bg-gradient-xp rounded-full flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-xp-foreground" />
                </div>
                <div>
                  <div className="font-medium">Streak Starter</div>
                  <div className="text-sm text-muted-foreground">
                    {profile.currentStreak} day learning streak
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 pb-8">
          <Button onClick={() => navigate('/')} className="w-full" size="lg">
            Continue Learning
          </Button>
        </div>
      </div>
    </div>
  );
}
