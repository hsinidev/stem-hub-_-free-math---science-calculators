import React from 'react';

export interface BlogPost {
  slug: string;
  title: string;
  content: string;
}

export interface StaticContent {
  title: string;
  content: React.ReactNode;
}