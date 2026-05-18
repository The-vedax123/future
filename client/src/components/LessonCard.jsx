import { GraduationCap, Bookmark, BookmarkCheck } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

export default function LessonCard({ lesson, onView, onSave, saved = false }) {
  return (
    <Card className="hover:border-green-200 transition-colors">
      <CardContent className="pt-5">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-green-100 p-2 text-green-700">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-navy">{lesson.title}</h3>
            <p className="mt-1 text-sm text-slate-500 line-clamp-2">{lesson.summary || lesson.description}</p>
            {lesson.category && (
              <span className="mt-2 inline-block rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
                {lesson.category}
              </span>
            )}
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm" className="flex-1" onClick={() => onView?.(lesson)}>
            Read lesson
          </Button>
          {onSave && (
            <Button variant="ghost" size="sm" onClick={() => onSave(lesson)}>
              {saved ? <BookmarkCheck className="h-4 w-4 text-green-600" /> : <Bookmark className="h-4 w-4" />}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
