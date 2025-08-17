import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Trophy, Star, Flame, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { XPDisplay } from '@/components/XPDisplay';
import { StreakDisplay } from '@/components/StreakDisplay';
import { ProgressBar } from '@/components/ProgressBar';
import { SubmissionResponse } from '@/services/api';

export default function ResultsScreen() {
  const location = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();

  const [showCelebration, setShowCelebration] = useState(false);
  const [showXPAnimation, setShowXPAnimation] = useState(false);
  const [showProgressAnimation, setShowProgressAnimation] = useState(false);

  const result = location.state?.result as SubmissionResponse;
  const lessonTitle = location.state?.lessonTitle as string;

  useEffect(() => {
    if (!result) {
      navigate('/');
      return;
    }

    // Stagger animations for better effect
    setTimeout(() => setShowCelebration(true), 500);
    setTimeout(() => setShowXPAnimation(true), 1000);
    setTimeout(() => setShowProgressAnimation(true), 1500);
  }, [result, navigate]);

  if (!result) {
    return null;
  }

  const totalProblems = result.totalProblems;
  const isGreatPerformance = result.correctCount >= totalProblems * 0.8;
  const isPerfectScore = result.lessonProgress >= 1.0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-primary/5">
      {/* Celebration Overlay */}
      {showCelebration && isPerfectScore && (
        <div className="fixed inset-0 pointer-events-none z-20">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-accent/20 animate-pulse" />
          {/* Confetti effect could be added here */}
        </div>
      )}

      <div className="max-w-md mx-auto px-4 py-8">
        {/* Main Results Card */}
        <Card
          className={`shadow-card mb-6 transition-all duration-1000 ${
            showCelebration ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          <CardContent className="p-8 text-center">
            {/* Trophy Icon */}
            <div
              className={`
              inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 transition-all duration-1000
              ${
                isPerfectScore
                  ? 'bg-gradient-success'
                  : isGreatPerformance
                  ? 'bg-gradient-primary'
                  : 'bg-gradient-xp'
              }
            `}
            >
              <Trophy className="w-10 h-10 text-white" />
            </div>

            {/* Main Message */}
            <h1 className="text-2xl font-bold mb-2">
              {isPerfectScore
                ? '🎉 Perfect Score!'
                : isGreatPerformance
                ? '🌟 Great Job!'
                : '👍 Good Effort!'}
            </h1>

            <p className="text-muted-foreground mb-6">
              You got {result.correctCount} out of {totalProblems} problems
              correct!
            </p>

            {/* Score Details */}
            <div className="space-y-4">
              {/* XP Gained */}
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-xp" />
                  <span className="font-medium">XP Earned</span>
                </div>
                <XPDisplay
                  xp={result.earnedXP}
                  showAnimation={showXPAnimation}
                  size="md"
                />
              </div>

              {/* Streak */}
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-accent" />
                  <span className="font-medium">Streak</span>
                </div>
                <StreakDisplay
                  current={result.streak.current}
                  best={result.streak.best}
                  showBest
                />
              </div>

              {/* Progress */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-5 h-5 text-primary" />
                  <span className="font-medium">Lesson Progress</span>
                </div>
                <ProgressBar
                  progress={result.lessonProgress}
                  showLabel
                  animated={showProgressAnimation}
                  label={`Result Submission Progress`}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Motivational Message */}
        <Card className="shadow-card mb-8">
          <CardContent className="p-6 text-center">
            <div className="space-y-3">
              {isPerfectScore ? (
                <>
                  <h3 className="font-bold text-lg text-secondary">
                    Outstanding! 🏆
                  </h3>
                  <p className="text-muted-foreground">
                    You've mastered {lessonTitle}! Your dedication to learning
                    is paying off.
                  </p>
                </>
              ) : isGreatPerformance ? (
                <>
                  <h3 className="font-bold text-lg text-primary">
                    Well Done! 💪
                  </h3>
                  <p className="text-muted-foreground">
                    You're really getting the hang of {lessonTitle}. Keep up the
                    great work!
                  </p>
                </>
              ) : (
                <>
                  <h3 className="font-bold text-lg text-accent">
                    Keep Going! 📈
                  </h3>
                  <p className="text-muted-foreground">
                    Every expert was once a beginner. Review {lessonTitle} and
                    try again!
                  </p>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button onClick={() => navigate('/')} className="w-full" size="lg">
            Continue Learning
          </Button>

          {result.lessonProgress < 1.0 && (
            <Button
              variant="outline"
              onClick={() => navigate(`/lesson/${id}`)}
              className="w-full"
              size="lg"
            >
              Try Again
            </Button>
          )}
        </div>

        {/* Total XP Display */}
        <div className="text-center mt-6">
          <p className="text-sm text-muted-foreground mb-2">Total XP</p>
          <XPDisplay xp={result.newTotalXP} size="lg" className="mx-auto" />
        </div>
      </div>
    </div>
  );
}
