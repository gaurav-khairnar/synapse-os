import type { SystemOverviewModel } from './system-overview.types';

export const systemOverviewModel: SystemOverviewModel = {
  engineeringPhilosophy:
    'Connect practical sensing, embedded processing, and clear monitoring to make physical systems easier to observe.',
  currentDirection:
    'Core: Embedded Systems, IoT, and Embedded C. Hardware and platform: Arduino, ESP32, and PCB Design. Engineering: Problem Solving and IoT Application Development.',
  domains: [
    {
      id: 'core',
      label: 'CORE',
      category: 'Core',
      description: 'Embedded Systems, IoT, and Embedded C.',
      position: { x: 50, y: 18 },
      relatedDomainIds: ['hardware', 'engineering'],
      relationshipIds: ['core-to-hardware', 'core-to-engineering'],
    },
    {
      id: 'hardware',
      label: 'HARDWARE / PLATFORM',
      category: 'Hardware / Platform',
      description: 'Arduino, ESP32, and PCB Design.',
      position: { x: 20, y: 52 },
      relatedDomainIds: ['core', 'engineering'],
      relationshipIds: ['core-to-hardware', 'hardware-to-engineering'],
    },
    {
      id: 'engineering',
      label: 'ENGINEERING',
      category: 'Engineering',
      description: 'Problem Solving and IoT Application Development.',
      position: { x: 50, y: 52 },
      relatedDomainIds: ['core', 'hardware', 'exploring'],
      relationshipIds: ['core-to-engineering', 'hardware-to-engineering', 'engineering-to-exploring'],
    },
    {
      id: 'exploring',
      label: 'EXPLORING',
      category: 'Future direction',
      description: 'Developing toward broader advanced embedded and IoT work.',
      position: { x: 80, y: 52 },
      relatedDomainIds: ['engineering'],
      relationshipIds: ['engineering-to-exploring'],
    },
  ],
  relationships: [
    {
      id: 'core-to-hardware',
      sourceDomainId: 'core',
      targetDomainId: 'hardware',
      label: 'applies to',
      description: 'Core embedded and IoT interests connect to hardware platforms and PCB design.',
      type: 'connects',
    },
    {
      id: 'core-to-engineering',
      sourceDomainId: 'core',
      targetDomainId: 'engineering',
      label: 'supports',
      description: 'Embedded Systems and IoT provide a foundation for application development and problem solving.',
      type: 'enables',
    },
    {
      id: 'hardware-to-engineering',
      sourceDomainId: 'hardware',
      targetDomainId: 'engineering',
      label: 'supports',
      description: 'Arduino, ESP32, and PCB Design support practical IoT application development.',
      type: 'informs',
    },
    {
      id: 'engineering-to-exploring',
      sourceDomainId: 'engineering',
      targetDomainId: 'exploring',
      label: 'develops toward',
      description: 'Current hands-on practice supports continued development toward broader embedded and IoT work.',
      type: 'supports',
    },
  ],
};
