'use client';

import React, { Suspense } from 'react';
import HomePage from '../page';

export default function PreviewPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-[var(--text-muted)]">Loading template preview...</div>}>
      <HomePage />
    </Suspense>
  );
}
