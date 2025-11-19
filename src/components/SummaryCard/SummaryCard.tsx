// src/components/SummaryCard.tsx
import React, {
  useState,
  useCallback,
  useMemo,
  type FC,
  type MouseEvent,
} from 'react';
import { FileText, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import { SummaryCardProps } from './SummaryCard.types';

const SummaryCard: FC<SummaryCardProps> = ({ summary, loading }) => {
  const [copied, setCopied] = useState(false);

  const hasSummary = useMemo(() => !!summary, [summary]);

  const handleCopy = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      if (!summary) return;

      navigator.clipboard.writeText(summary);
      setCopied(true);
      toast.success('Summary copied to clipboard!');

      setTimeout(() => setCopied(false), 2000);
    },
    [summary]
  );

  const copyButtonContent = useMemo(
    () =>
      copied ? (
        <>
          <Check className="h-4 w-4" />
          Copied!
        </>
      ) : (
        <>
          <Copy className="h-4 w-4" />
          Copy
        </>
      ),
    [copied]
  );

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="h-6 w-6 text-blue-500" />
          <h2 className="text-xl font-semibold text-gray-800">Summary</h2>
        </div>
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6" />
        </div>
      </div>
    );
  }

  if (!hasSummary) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <FileText className="h-6 w-6 text-blue-500" />
          <h2 className="text-xl font-semibold text-gray-800">Summary</h2>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
        >
          {copyButtonContent}
        </button>
      </div>
      <div className="prose max-w-none">
        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
          {summary}
        </p>
      </div>
    </div>
  );
};

export default SummaryCard;