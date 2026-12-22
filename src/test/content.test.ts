import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { CERTIFICATIONS, ACHIEVEMENTS } from '@/data/certifications';
import { PROJECTS } from '@/data/projects';
import { SKILL_CATEGORIES } from '@/data/skills';
import { ECOSYSTEM_DOMAINS } from '@/components/OrbitalTechStack';

const PUBLIC_DIR = path.resolve(__dirname, '../../public');

describe('certificate links', () => {
  const withFiles = CERTIFICATIONS.filter((c) => c.certificatePdfUrl);

  it.each(withFiles.map((c) => [c.id, c.certificatePdfUrl as string]))(
    '%s points to a file that exists in public/',
    (_id, url) => {
      const filePath = url.split('#')[0];
      expect(fs.existsSync(path.join(PUBLIC_DIR, filePath))).toBe(true);
    },
  );

  it('links each Coursera certificate to its own page of the combined PDF', () => {
    const coursera = CERTIFICATIONS.filter((c) => c.platform === 'Coursera');
    const pages = coursera.map((c) => c.certificatePdfUrl?.match(/#page=(\d+)$/)?.[1]);
    expect(pages).toEqual(['1', '2', '3', '4', '5']);
  });

  it('uses the official verification page for NPTEL certificates', () => {
    for (const cert of CERTIFICATIONS.filter((c) => c.platform === 'NPTEL')) {
      expect(cert.verificationUrl).toMatch(/^https:\/\/nptel\.ac\.in\/noc\/E_Certificate\/NPTEL24MG/);
    }
  });
});

describe('content accuracy', () => {
  const allText = JSON.stringify({ CERTIFICATIONS, ACHIEVEMENTS, PROJECTS, SKILL_CATEGORIES, ECOSYSTEM_DOMAINS });

  it.each(['SMOTE', '94% precision', '95%+', 'encrypted chunk', 'production-ready', 'Production-ready'])(
    'no longer claims "%s"',
    (phrase) => {
      expect(allText).not.toContain(phrase);
    },
  );

  it('describes SupportSphere AI as a MERN project, not Python/NLP', () => {
    const project = PROJECTS.find((p) => p.id === 'supportsphere-ai');
    expect(project?.category).toBe('Full Stack');
    expect(project?.technologies).not.toContain('Python');
    expect(JSON.stringify(project)).not.toMatch(/NLP|Natural Language/);
  });

  it('every project links to a GitHub URL', () => {
    for (const project of PROJECTS) {
      expect(project.githubUrl).toMatch(/^https:\/\/github\.com\/Shsrma/);
    }
  });
});
