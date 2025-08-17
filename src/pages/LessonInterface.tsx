import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ProgressBar } from '@/components/ProgressBar';
import { api, LessonDetails, Answer } from '@/services/api';
import { uuid } from '@/lib/utils';

export default function LessonInterface() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState<LessonDetails | null>(null);
  const [currentProblem, setCurrentProblem] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [inputValue, setInputValue] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchLesson = async () => {
      if (!id) return;

      try {
        const lessonData = await api.getLesson(id);
        setLesson(lessonData);
      } catch (error) {
        console.error('Failed to fetch lesson:', error);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [id, navigate]);

  const currentProblemData = lesson?.problems[currentProblem];
  const progress = lesson ? (currentProblem + 1) / lesson.problems.length : 0;

  const handleNext = () => {
    if (!currentProblemData) return;

    // Save the current answer
    const answer: Answer = {
      problemId: currentProblemData.id,
      ...(currentProblemData.type === 'MULTIPLE_CHOICE'
        ? { optionId: selectedOption }
        : { value: parseFloat(inputValue) }),
    };

    setAnswers((prev) => [...prev, answer]);

    // Move to next problem or submit
    if (currentProblem < (lesson?.problems.length || 0) - 1) {
      setCurrentProblem((prev) => prev + 1);
      setSelectedOption('');
      setInputValue('');
    } else {
      handleSubmitLesson([...answers, answer]);
    }
  };

  const handleSubmitLesson = async (finalAnswers: Answer[]) => {
    if (!id || !lesson) return;

    setSubmitting(true);
    try {
      const result = await api.submitLesson(id, {
        attemptId: uuid(),
        answers: finalAnswers,
      });

      navigate(`/results/${id}`, {
        state: {
          result,
          lessonTitle: lesson.title,
        },
      });
    } catch (error) {
      console.error('Failed to submit lesson:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const canProceed =
    currentProblemData?.type === 'MULTIPLE_CHOICE'
      ? selectedOption
      : inputValue.trim();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading lesson...</p>
        </div>
      </div>
    );
  }

  if (!lesson || !currentProblemData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Lesson not found</p>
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
        <div className="max-w-md mx-auto px-4 py-4">
          <div className="flex items-center gap-4 mb-3">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h1 className="font-semibold truncate">{lesson.title}</h1>
              <p className="text-sm text-muted-foreground">
                Problem {currentProblem + 1} of {lesson.problems.length}
              </p>
            </div>
          </div>
          <ProgressBar progress={progress} animated={false} />
        </div>
      </div>

      {/* Problem Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        <Card className="shadow-card mb-6">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-6 leading-relaxed">
              {currentProblemData.question}
            </h2>

            {currentProblemData.type === 'MULTIPLE_CHOICE' ? (
              <div className="space-y-3">
                {currentProblemData.options?.map((option) => (
                  <Button
                    key={option.id}
                    variant={
                      selectedOption === option.id
                        ? 'answer-selected'
                        : 'answer'
                    }
                    className="w-full h-auto p-4"
                    onClick={() => setSelectedOption(option.id)}
                  >
                    <div className="flex items-center gap-3 w-full">
                      <div
                        className={`
                        w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all
                        ${
                          selectedOption === option.id
                            ? 'border-primary bg-primary'
                            : 'border-current bg-transparent'
                        }
                      `}
                      >
                        {selectedOption === option.id && (
                          <div className="w-3 h-3 rounded-full bg-primary-foreground" />
                        )}
                      </div>
                      <span className="text-left flex-1">{option.option}</span>
                    </div>
                  </Button>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <Input
                  type="number"
                  placeholder="Enter your answer"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="text-lg p-4 text-center"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Button */}
        <div className="space-y-3">
          <Button
            onClick={handleNext}
            disabled={!canProceed || submitting}
            className="w-full"
            size="lg"
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <div className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full"></div>
                Submitting...
              </span>
            ) : currentProblem < lesson.problems.length - 1 ? (
              'Next Problem'
            ) : (
              'Complete Lesson'
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
