import { Briefcase, Bookmark, BookmarkCheck } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

export default function BusinessIdeaCard({ idea, onView, onSave, saved = false }) {
  return (
    <Card className="hover:border-green-200 transition-colors">
      <CardContent className="pt-5">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-green-100 p-2 text-green-700">
            <Briefcase className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-navy">{idea.title}</h3>
            <p className="mt-1 text-sm text-slate-500 line-clamp-2">{idea.description}</p>
            {(idea.minCapital != null || idea.maxCapital != null) && (
              <p className="mt-2 text-xs font-medium text-green-700">
                Capital: K{Number(idea.minCapital || 0).toLocaleString()} – K{Number(idea.maxCapital || 0).toLocaleString()}
              </p>
            )}
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm" className="flex-1" onClick={() => onView?.(idea)}>
            View details
          </Button>
          {onSave && (
            <Button variant="ghost" size="sm" onClick={() => onSave(idea)}>
              {saved ? <BookmarkCheck className="h-4 w-4 text-green-600" /> : <Bookmark className="h-4 w-4" />}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
