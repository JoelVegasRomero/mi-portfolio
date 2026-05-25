import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  PERSONAL_INFO,
  PROJECTS,
  BOOKS,
  VIDEOS,
  TOOLS,
  IDOLS,
} from '../data/content';

const STORAGE_KEY = 'portfolio_admin_content';

const defaultContent = {
  personalInfo: PERSONAL_INFO,
  projects: PROJECTS,
  books: BOOKS,
  videos: VIDEOS,
  tools: TOOLS,
  idols: IDOLS,
};

function loadContent() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...defaultContent, ...parsed };
    }
  } catch (e) {
    console.warn('Error loading admin content:', e);
  }
  return defaultContent;
}

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [content, setContent] = useState(loadContent);

  const updateSection = useCallback((section, value) => {
    setContent((prev) => {
      const updated = { ...prev, [section]: value };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Error saving content:', e);
      }
      return updated;
    });
  }, []);

  const resetSection = useCallback((section) => {
    setContent((prev) => {
      const updated = { ...prev, [section]: defaultContent[section] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch (e) {
        console.warn('Error resetting content:', e);
      }
      return updated;
    });
  }, []);

  const resetAll = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setContent(defaultContent);
  }, []);

  return (
    <ContentContext.Provider value={{ content, updateSection, resetSection, resetAll, defaultContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used within ContentProvider');
  return ctx;
}
