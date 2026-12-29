import React, { useState } from 'react';
import { findBankingQuestion, findBankingTopic } from '../../data/banking';
import type { BankingPillarId, BankingTab } from '../../types/banking';
import { BankingCircuitsView } from './BankingCircuitsView';
import { BankingGlossarySimulatorsView } from './BankingGlossarySimulatorsView';
import { BankingPanoramaView } from './BankingPanoramaView';
import { BankingQuestionsBankView } from './BankingQuestionsBankView';

export type { BankingTab };

export interface BankingNavigationTarget {
  pillarId?: BankingPillarId | null;
  topicId?: string | null;
  questionId?: string | null;
  glossaryQuery?: string;
}

interface BankingWorkspaceViewProps {
  activeTab: BankingTab;
  onChangeTab: (tab: BankingTab) => void;
  externalTarget?: BankingNavigationTarget | null;
}

export const BankingWorkspaceView: React.FC<BankingWorkspaceViewProps> = ({
  activeTab,
  onChangeTab,
  externalTarget,
}) => {
  const [activePillarId, setActivePillarId] = useState<BankingPillarId | null>(
    externalTarget?.pillarId ?? null
  );
  const [activeTopicId, setActiveTopicId] = useState<string | null>(
    externalTarget?.topicId ?? null
  );
  const [activeQuestionId, setActiveQuestionId] = useState<string | null>(
    externalTarget?.questionId ?? null
  );
  const [bankQuestionId, setBankQuestionId] = useState<string | null>(
    externalTarget?.questionId ?? null
  );
  const [glossaryQuery, setGlossaryQuery] = useState<string>(
    externalTarget?.glossaryQuery ?? ''
  );
  const [appliedExternalTarget, setAppliedExternalTarget] = useState<
    BankingNavigationTarget | null | undefined
  >(externalTarget);

  if (externalTarget && externalTarget !== appliedExternalTarget) {
    setAppliedExternalTarget(externalTarget);
    if (externalTarget.pillarId !== undefined) setActivePillarId(externalTarget.pillarId);
    if (externalTarget.topicId !== undefined) setActiveTopicId(externalTarget.topicId);
    if (externalTarget.questionId !== undefined) {
      setActiveQuestionId(externalTarget.questionId);
      setBankQuestionId(externalTarget.questionId);
    }
    if (externalTarget.glossaryQuery !== undefined) {
      setGlossaryQuery(externalTarget.glossaryQuery);
    }
  }

  const handleOpenTopicInPanorama = (topicId: string, pillarId?: BankingPillarId) => {
    const resolved = findBankingTopic(topicId);
    setActivePillarId(pillarId ?? resolved?.pillar.id ?? null);
    setActiveTopicId(topicId);
    setActiveQuestionId(null);
    onChangeTab('panorama');
  };

  const handleJumpToQuestionGlobal = (questionId: string) => {
    const resolved = findBankingQuestion(questionId);
    if (resolved) {
      setActivePillarId(resolved.pillar.id);
      setActiveTopicId(resolved.topic.id);
      setActiveQuestionId(resolved.question.id);
      onChangeTab('panorama');
    }
  };

  const handleJumpToGlossaryTerm = (termQuery: string) => {
    setGlossaryQuery(termQuery);
    onChangeTab('glossario');
  };

  return (
    <div className="flex-1 flex min-h-0 overflow-hidden relative">
      {activeTab === 'panorama' && (
        <BankingPanoramaView
          activePillarId={activePillarId}
          activeTopicId={activeTopicId}
          activeQuestionId={activeQuestionId}
          onSelectPillar={setActivePillarId}
          onSelectTopic={(topicId, pillarId) => {
            if (pillarId) setActivePillarId(pillarId);
            setActiveTopicId(topicId);
          }}
          onSelectQuestion={setActiveQuestionId}
          onJumpToQuestionGlobal={handleJumpToQuestionGlobal}
          onJumpToGlossaryTerm={handleJumpToGlossaryTerm}
          onOpenCircuits={() => onChangeTab('fluxos')}
        />
      )}

      {activeTab === 'fluxos' && (
        <BankingCircuitsView
          onOpenTopicInPanorama={(topicId, pillarId) =>
            handleOpenTopicInPanorama(topicId, pillarId)
          }
        />
      )}

      {activeTab === 'duvidas' && (
        <BankingQuestionsBankView
          initialQuestionId={bankQuestionId}
          onOpenContextInPanorama={(pillarId, topicId, questionId) => {
            setActivePillarId(pillarId);
            setActiveTopicId(topicId);
            setActiveQuestionId(questionId);
            onChangeTab('panorama');
          }}
        />
      )}

      {activeTab === 'glossario' && (
        <BankingGlossarySimulatorsView
          key={glossaryQuery || 'all'}
          initialQuery={glossaryQuery}
          onOpenTopicInPanorama={(pillarId, topicId) => {
            setActivePillarId(pillarId);
            setActiveTopicId(topicId ?? null);
            setActiveQuestionId(null);
            onChangeTab('panorama');
          }}
        />
      )}
    </div>
  );
};
