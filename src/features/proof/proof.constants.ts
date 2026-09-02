import type { WorkProof } from './proof.types';

export const workProofs: readonly WorkProof[] = [
  {
    id: 'smart-grid-monitoring',
    title:
      'Smart Grid Monitoring System with IoT-Enabled Real-Time Energy Tracking and Alerting',
    summary:
      'An in-development project for real-time electrical monitoring, remote visibility, and energy observation.',
    problem:
      'Traditional or manual electrical monitoring can lack continuous real-time visibility, remote access, and timely awareness of abnormal voltage, current, overload, overheating, and power-consumption conditions.',
    approach:
      'Use electrical and environmental sensors connected to an ESP32 for continuous acquisition of monitoring data, then expose readings through Wi-Fi and MQTT communication.',
    implementation:
      'ESP32, sensors, Wi-Fi, MQTT, a web-based monitoring interface, and real-time measurement of voltage, current, power consumption, temperature, and load status.',
    decisions: [
      {
        id: 'sensing-to-monitoring',
        decision:
          'Combine sensing, ESP32 processing, wireless communication, and a monitoring interface with MQTT.',
        rationale:
          'This architecture supports continuous visibility, remote observation, abnormal-condition awareness, and energy monitoring.',
      },
    ],
    outcome:
      'Provides a practical approach to real-time electrical monitoring and remote visibility without claiming production deployment or measured performance results.',
    domain: 'Embedded Systems · IoT · Energy Monitoring',
  },
];

function assertWorkProofModels(models: readonly WorkProof[]) {
  const proofIds = new Set(models.map((proof) => proof.id));

  if (proofIds.size !== models.length) {
    throw new Error('Proof IDs must be unique.');
  }

  models.forEach(assertWorkProofModel);
}

function assertWorkProofModel(proof: WorkProof) {
  const decisionIds = new Set(proof.decisions.map((decision) => decision.id));
  const evidenceIds = new Set(proof.evidence?.map((evidence) => evidence.id) ?? []);
  const hasRequiredContent = Boolean(
    proof.id &&
    proof.title &&
    proof.summary &&
    proof.problem &&
    proof.approach &&
    proof.decisions.length,
  );
  const hasValidDecisions = proof.decisions.every(
    (decision) =>
      Boolean(decision.id && decision.decision && decision.rationale) &&
      (!decision.tradeOff ||
        Boolean(
          decision.tradeOff.alternatives.length &&
          decision.tradeOff.chosen &&
          decision.tradeOff.reason,
        )),
  );
  const hasValidEvidence = proof.evidence?.every((evidence) =>
    Boolean(evidence.id && evidence.type && evidence.label),
  );

  if (
    !hasRequiredContent ||
    !hasValidDecisions ||
    hasValidEvidence === false ||
    decisionIds.size !== proof.decisions.length ||
    evidenceIds.size !== (proof.evidence?.length ?? 0)
  ) {
    throw new Error('Proof contains invalid evidence data.');
  }
}

assertWorkProofModels(workProofs);
