export interface StudentProfileProgressData {
  id?: string;
  name: string;
  college?: string;
  department?: string;
  year?: string;
  rollNumber?: string;
  courseId: string;
  courseName: string;
  cgpa: number;
  learningStudyHours?: number;
  weeklyStudyGoalHours?: number;
  targetCgpa?: number;
  studyStreakDays?: number;
  bandwidthSavedMB?: number;
}

export type StudentProfile = StudentProfileProgressData;

export interface ProgressAnalysisResult {
  executiveSummary: string;
  standingGrade: string;
  topStrengths: string[];
  growthOpportunities: string[];
  weeklyActionPlan: string[];
  strategicAdvice: string;
}

export function generateFallbackProgressAnalysis(
  student: StudentProfileProgressData,
  topicsMasteredCount: number,
  totalTopicsCount: number,
  quizzesCompletedCount: number,
  averageQuizScore: number
): ProgressAnalysisResult {
  const cgpa = student.cgpa;
  let standingGrade = 'First Class with Distinction';
  if (cgpa < 8.0) standingGrade = 'Second Class / Passing';
  else if (cgpa < 8.5) standingGrade = 'First Class Standing';
  else if (cgpa < 9.0) standingGrade = 'First Class with Honors';

  // Course-specific recommendations
  let courseStrengths: string[] = [];
  let courseGrowth: string[] = [];
  let courseAdvice = '';

  switch (student.courseId) {
    case 'cs':
      courseStrengths = [
        'Strong algorithmic intuition and mastery in dynamic programming recurrences and time-complexity proofs.',
        'High aptitude in computational graphs, deep learning backpropagation, and machine learning architectures.',
        'Disciplined engagement with low-bandwidth lecture transcripts and practice exam problem sets.'
      ];
      courseGrowth = [
        'Strengthen distributed systems concurrency (Raft leader consensus, atomic vector clocks).',
        'Consolidate B+ tree database indexing strategies and 3NF/BCNF normalization scenarios.'
      ];
      courseAdvice = 'Prioritize building 1 full-stack distributed system project and complete 2 algorithmic mock problem sets weekly ahead of semester campus placements and technical interviews.';
      break;
    case 'ece':
      courseStrengths = [
        'Robust foundation in CMOS digital VLSI inverter timing constraints and setup/hold slack calculation.',
        'Practical knowledge of ARM Cortex-M interrupt service routine latency and memory-mapped hardware buses.',
        'Consistent problem solving across offline circuit practice tests.'
      ];
      courseGrowth = [
        'Deepen Z-Transform pole-zero stability proofs in digital signal processing (DSP).',
        'Refine high-frequency analog amplifier phase margin analysis and Bode plot stabilization.'
      ];
      courseAdvice = 'Dedicate lab hours to FPGA RTL synthesis and practice timing closure simulations for upcoming semester practical exams.';
      break;
    case 'mech':
      courseStrengths = [
        'Firm grasp of Navier-Stokes fluid boundary layer equations and computational finite volume modeling.',
        'Strong analytical mechanics in von Mises yield criteria and 3D finite element stress tensor analysis.',
        'Excellent study discipline across applied thermodynamics and thermal power cycle efficiency.'
      ];
      courseGrowth = [
        'Review supersonic shock wave relations in compressible fluid dynamics.',
        'Improve CAD/CAM geometric tolerance (GD&T) assembly simulations.'
      ];
      courseAdvice = 'Combine CFD simulation practice with formula car / mechatronics chassis analysis to enhance your core engineering portfolio.';
      break;
    case 'biotech':
      courseStrengths = [
        'Advanced understanding of CRISPR-Cas9 single-guide RNA mechanics and HDR/NHEJ repair pathways.',
        'Detailed comprehension of Monod fermentation kinetics and oxygen mass transfer in stirred bioreactors.',
        'High retention of molecular cloning and computational genomics workflows.'
      ];
      courseGrowth = [
        'Expand bio-statistical genomics pipelines in Python and Biopython.',
        'Master downstream tangential flow ultrafiltration membrane fouling resistance.'
      ];
      courseAdvice = 'Prepare a research synopsis linking computational gene analysis with lab bioprocess yields for upcoming national fellowship applications.';
      break;
    case 'business':
      courseStrengths = [
        'Rigorous quantitative corporate valuation modeling using DCF and WACC sensitivity tables.',
        'Strong econometric regression diagnostics and A/B test hypothesis validation.',
        'Effective synthesis of financial case studies and operational metrics.'
      ];
      courseGrowth = [
        'Deepen stochastic Monte Carlo simulation in risk arbitrage and options pricing.',
        'Enhance SQL querying and cohort retention metrics for high-dimensional business data.'
      ];
      courseAdvice = 'Target building dynamic financial models in spreadsheets and practice presentation of quantitative case findings under time constraints.';
      break;
    default:
      courseStrengths = [
        'Consistent dedication to core subject curriculum and regular study sessions.',
        'High score attainment across offline browser practice modules.',
        'Proactive resource downloads and organized offline study materials.'
      ];
      courseGrowth = [
        'Deepen advanced theoretical derivations in higher-level semester modules.',
        'Increase weekly problem solving volume to build speed and accuracy.'
      ];
      courseAdvice = 'Maintain your active study streak and review previously mastered topics every fortnight to ensure long-term retention.';
      break;
  }

  const executiveSummary = `${student.name} demonstrates exemplary academic performance in ${student.courseName} with a cumulative CGPA of ${cgpa.toFixed(2)}/10.0 (${standingGrade}). With ${student.learningStudyHours ?? 24} hours of documented learning, ${quizzesCompletedCount} practice examinations completed at an average of ${averageQuizScore}%, and ${topicsMasteredCount} of ${totalTopicsCount} syllabus units mastered, the student is tracking well ahead of cohort benchmarks.`;

  const weeklyActionPlan = [
    `Complete remaining in-progress syllabus modules in ${student.courseName} (target 2 hours per module).`,
    `Take at least 1 timed offline practice quiz to maintain test fluency and review any missed explanations.`,
    `Utilize the JanConnect AI Academic Solver to derive step-by-step solutions for challenging semester problem sets.`
  ];

  return {
    executiveSummary,
    standingGrade,
    topStrengths: courseStrengths,
    growthOpportunities: courseGrowth,
    weeklyActionPlan,
    strategicAdvice: courseAdvice,
  };
}
