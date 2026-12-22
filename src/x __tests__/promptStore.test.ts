import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { usePromptStore } from '../store';

// Reset store before each test
describe('prompt store', () => {
  beforeEach(() => {
    usePromptStore.setState({
      prompts: [],
      templates: [],
      modelProfiles: [],
      providerConfigs: [],
      customComponents: [],
      history: [],
      favorites: [],
      recentPrompts: [],
      currentPrompt: null,
      searchQuery: '',
      selectedCategory: null,
    });
  });

  it('adds a prompt correctly', () => {
    const testPrompt = {
      id: 'test-id',
      title: 'Test Prompt',
      content: 'Test content',
      originalInput: 'test',
      category: 'textGeneration',
      tags: [],
      modelProfileId: null,
      promptLanguage: 'en' as const,
      interfaceLanguage: 'en' as const,
      isFavorite: false,
      version: 1,
      parentId: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      metadata: {
        wordCount: 0,
        characterCount: 0,
        estimatedTokens: 0,
        generationMode: 'local' as const,
      },
    };

    usePromptStore.getState().addPrompt(testPrompt);
    expect(usePromptStore.getState().prompts).toHaveLength(1);
    expect(usePromptStore.getState().prompts[0].id).toBe('test-id');
  });

  it('toggles favorite status', () => {
    const testPromptId = 'test-id';
    usePromptStore.setState({
      favorites: [],
      prompts: [{ id: testPromptId, title: 'Test', content: '', originalInput: '', category: '', tags: [], modelProfileId: null, promptLanguage: 'en', interfaceLanguage: 'en', isFavorite: false, version: 1, parentId: null, createdAt: '', updatedAt: '', metadata: { wordCount: 0, characterCount: 0, estimatedTokens: 0, generationMode: 'local' } }],
    });

    usePromptStore.getState().toggleFavorite(testPromptId);
    expect(usePromptStore.getState().favorites).toContain(testPromptId);

    usePromptStore.getState().toggleFavorite(testPromptId);
    expect(usePromptStore.getState().favorites).not.toContain(testPromptId);
  });

  it('searches prompts by query', () => {
    usePromptStore.setState({
      prompts: [
        { id: '1', title: 'JavaScript Code', content: '...', originalInput: '', category: '', tags: [], modelProfileId: null, promptLanguage: 'en', interfaceLanguage: 'en', isFavorite: false, version: 1, parentId: null, createdAt: '', updatedAt: '', metadata: { wordCount: 0, characterCount: 0, estimatedTokens: 0, generationMode: 'local' } },
        { id: '2', title: 'Python Code', content: '...', originalInput: '', category: '', tags: [], modelProfileId: null, promptLanguage: 'en', interfaceLanguage: 'en', isFavorite: false, version: 1, parentId: null, createdAt: '', updatedAt: '', metadata: { wordCount: 0, characterCount: 0, estimatedTokens: 0, generationMode: 'local' } },
      ],
    });

    usePromptStore.getState().setSearchQuery('JavaScript');
    expect(usePromptStore.getState().searchQuery).toBe('JavaScript');
  });
});