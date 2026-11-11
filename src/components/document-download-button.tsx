"use client";

import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'https://admin.scandicschools.com';

interface DocumentDownloadButtonProps {
  documentId: number;
  downloadUrl: string;
  fileName: string;
  buttonText: string;
}

export function DocumentDownloadButton({
  documentId,
  buttonText
}: DocumentDownloadButtonProps) {
  // The /media/ path is not served in production (404), but this endpoint is,
  // and it already sends Content-Disposition with the original filename.
  const href = `${API_BASE}/api/documents/${documentId}/download/`;

  return (
    <Button size="sm" variant="outline" className="text-xs" asChild>
      <a href={href} target="_blank" rel="noopener noreferrer">
        <Download className="h-3 w-3 mr-1" />
        {buttonText}
      </a>
    </Button>
  );
}
