import type { EducationItem } from '../types';

// Public education info only: no student/registration numbers, no individual grades,
// no O-Level or A-Level results, no date of birth.
// TODO(user): confirm graduation date. Do not write "Graduated" until confirmed.

export const education: EducationItem[] = [
  {
    degree: 'BSc Software Engineering',
    school: 'Makerere University',
    period: '2022 to 2026',
    detail: 'CGPA 4.17 / 5.0',
    coursework: [
      'Software Architecture and Patterns',
      'Machine Learning',
      'Artificial Intelligence',
      'Cloud Computing and Big Data',
      'Software Security',
      'Software Testing and Verification',
      'Mobile Programming',
      'Software Quality Management',
    ],
  },
];
