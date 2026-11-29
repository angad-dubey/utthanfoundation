import { emailBody, gmailComposeHref } from './contact';

interface EnquiryAction {
  label: string;
  message: string;
  messagePrompt: string;
}

export interface Programme {
  slug: string;
  title: string;
  summary: string;
  introduction: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  sections: {
    title: string;
    text: string;
    items?: string[];
    ordered?: boolean;
  }[];
  actions: EnquiryAction[];
  enquiryNote: string;
}

export const programmeHref = (slug: string) => `#/programmes/${slug}`;

export const enquiryHref = (programme: string, action: EnquiryAction) =>
  gmailComposeHref(`${programme}: ${action.label}`, emailBody(action.message, action.messagePrompt));

export const programmes: Programme[] = [
  {
    slug: 'one-to-one-mentorship',
    title: 'One-to-One Mentorship',
    summary: 'Individual connections between students and volunteer professionals, with space to explore goals and build a practical learning plan.',
    introduction: 'Access to someone who listens can make a difference. We are preparing a long-term mentorship initiative for students with limited access to professional guidance, separate from our group talks and workshops.',
    image: '/images/programmes/mentorship.webp',
    imageAlt: 'Illustration of an Indian college student and a professional discussing a notebook together.',
    highlights: ['Personalised guidance', 'Career exploration', 'Regular check-ins'],
    sections: [
      {
        title: 'Guidance shaped around the student',
        text: 'The intended focus is a supportive, individual relationship that helps students make informed choices and take manageable next steps.',
        items: ['Set personal learning and career goals.', 'Explore career paths with a volunteer professional.', 'Develop practical learning plans and review progress through regular follow-ups.'],
      },
      {
        title: 'A proposed mentorship journey',
        text: 'The process is being developed. Expressing interest is an enquiry, not an enrolment or a confirmed mentor match.',
        ordered: true,
        items: ['Express interest as a student or volunteer mentor.', 'Have an introductory conversation about goals, interests and availability.', 'Explore a suitable mentor match, subject to readiness and availability.', 'Agree on a learning plan and ongoing check-ins together.'],
      },
      {
        title: 'Building a safe foundation',
        text: 'Before launch, we need to establish screening, mentor orientation, consent and safe communication processes. These are preparation priorities, not services already in place.',
        items: ['Clear expectations and boundaries for students and mentors.', 'Consent and appropriate safeguarding arrangements.', 'A safe way to communicate and raise concerns.'],
      },
      {
        title: 'Who can express interest?',
        text: 'Students seeking individual guidance and professionals willing to volunteer can contact us. There is no fixed duration, guaranteed match or promise of immediate availability.',
      },
    ],
    actions: [
      {
        label: 'Express interest in mentorship',
        message: 'I am a student and would like to express interest in the One-to-One Mentorship initiative.',
        messagePrompt: 'SHARE YOUR STUDIES AND THE GUIDANCE YOU NEED',
      },
      {
        label: 'Volunteer as a mentor',
        message: 'I would like to volunteer as a mentor for the One-to-One Mentorship initiative.',
        messagePrompt: 'SHARE YOUR BACKGROUND AND HOW YOU CAN HELP',
      },
    ],
    enquiryNote: 'Tell us whether you are a student or prospective mentor, your interests and your general availability. Please do not email sensitive personal records.',
  },
  {
    slug: 'career-guidance',
    title: 'Career Guidance & Skill Development',
    summary: 'College seminars and online webinars connecting students with practical career options, foundational skills and working professionals.',
    introduction: 'We are preparing group sessions for students who have less access to career guidance. Our initial focus is first-year BTech, BCA and BSc Computer Science students in government and under-resourced colleges in Noida and Uttar Pradesh.',
    image: '/images/programmes/career-guidance.webp',
    imageAlt: 'Illustration of a professional answering questions from a group of Indian college students.',
    highlights: ['College sessions & webinars', 'Skills and project ideas', 'Hindi & English pilot'],
    sections: [
      {
        title: 'Practical questions, useful next steps',
        text: 'Sessions would help students connect their studies with possible career paths and start building skills at their own pace.',
        items: ['Explore career options and ask working professionals questions.', 'Understand foundational skills and choose achievable projects.', 'Find accessible learning resources and a practical next-step plan.'],
      },
      {
        title: 'A proposed first pilot',
        text: 'This is a proposed format, not a booked event. A free 60-minute session for approximately 30-40 students would be delivered in Hindi and English, coordinated with a faculty member.',
        items: ['Career options, foundational skills and project examples.', 'Student questions and practical resources to take away.', 'A faculty-coordinated follow-up after two weeks.'],
      },
      {
        title: 'Working with a college',
        text: 'Utthan Foundation would coordinate speakers and content. The college would coordinate students, a faculty contact, a room and available presentation facilities. Online delivery is also an option.',
        items: ['Faculty can share the course, year, group size and preferred format.', 'Dates and speaker availability would be discussed before confirmation.'],
      },
      {
        title: 'Group guidance, not individual mentoring',
        text: 'Attending a seminar or webinar does not create an ongoing one-to-one mentoring relationship. Students interested in individual support can separately enquire about our mentorship initiative.',
      },
    ],
    actions: [
      {
        label: 'Request a college session',
        message: 'I would like to explore a Career Guidance & Skill Development session for our college.',
        messagePrompt: 'SHARE YOUR COLLEGE, STUDENT GROUP AND SESSION GOALS',
      },
      {
        label: 'Volunteer as a speaker',
        message: 'I would like to volunteer as a speaker for Career Guidance & Skill Development sessions.',
        messagePrompt: 'SHARE YOUR BACKGROUND AND TOPICS YOU COULD COVER',
      },
    ],
    enquiryNote: 'College coordinators can share their college, course, student group and preferred format. Prospective speakers can share their field and topics they could cover.',
  },
  {
    slug: 'ai-upskilling',
    title: 'AI Upskilling & Practical Applications',
    summary: 'Hands-on learning about AI in different subjects and career fields, with a focus on useful applications and responsible use.',
    introduction: 'AI learning is not only for computer science. We are preparing workshops, seminars and webinars that help learners explore AI tools in their own academic and professional contexts, through demonstrations and guided exercises.',
    image: '/images/programmes/ai-upskilling.webp',
    imageAlt: 'Illustration of Indian learners and an educator using laptops with computing, spreadsheet and science diagrams.',
    highlights: ['Learning across subjects', 'Guided exercises', 'Verification & privacy'],
    sections: [
      {
        title: 'Applications across subjects',
        text: 'Examples would be adapted to the group, its learning needs and the tools available.',
        items: ['Computing: coding assistance, debugging and understanding generated code.', 'Commerce: spreadsheet analysis and business communication.', 'Sciences: learning support and exploring research literature, with source verification.', 'Education: lesson planning and creating learning materials.'],
      },
      {
        title: 'Learn by trying, then checking',
        text: 'A facilitator would demonstrate a practical task, guide learners through an exercise and discuss the result. The aim is to build judgement, not simply to accept a tool\'s answer.',
        items: ['Frame a clear question or task.', 'Try an application relevant to the subject.', 'Check accuracy, sources and limitations before using the result.'],
      },
      {
        title: 'Responsible use comes first',
        text: 'AI can produce confident but incorrect answers. Learners should verify outputs and sources, protect privacy and follow their institution\'s academic integrity rules.',
        items: ['Do not put sensitive, personal or confidential information into public AI tools.', 'Review generated code, calculations and factual claims independently.', 'Use AI to support understanding, not to misrepresent someone else\'s work as your own.'],
      },
      {
        title: 'What is being prepared',
        text: 'Session formats and availability are still being developed. We do not promise paid tool access, certifications or employment. Colleges and volunteer facilitators can enquire about a suitable learning session.',
      },
    ],
    actions: [
      {
        label: 'Request an AI learning session',
        message: 'I would like to explore an AI Upskilling & Practical Applications session for our learner group.',
        messagePrompt: 'SHARE YOUR LEARNER GROUP AND LEARNING GOALS',
      },
      {
        label: 'Volunteer as a facilitator',
        message: 'I would like to volunteer as a facilitator for AI Upskilling & Practical Applications sessions.',
        messagePrompt: 'SHARE YOUR EXPERIENCE AND AI TOPICS YOU CAN TEACH',
      },
    ],
    enquiryNote: 'Share the subject area, learner group, preferred format and available devices or internet access. Facilitators can tell us about their practical teaching experience.',
  },
  {
    slug: 'tuition-centre',
    title: 'Tuition Centre',
    summary: 'A learning support centre being developed to help students strengthen understanding and build confidence in their studies.',
    introduction: 'We are developing a centre for academic learning support. The intended focus is a welcoming environment where students can ask questions, revisit concepts and practise what they learn.',
    image: '/images/programmes/tuition-centre.webp',
    imageAlt: 'Conceptual illustration of an Indian educator helping a small group of school learners with books.',
    highlights: ['Academic learning support', 'Concepts & practice', 'Enquiries welcome'],
    sections: [
      {
        title: 'The intended learning support',
        text: 'We aim to create space for guided practice, help with understanding academic concepts and supportive learning habits. The final offering will be shared once arrangements are confirmed.',
      },
      {
        title: 'Details still to be confirmed',
        text: 'The location, opening date, class levels, eligibility, fees, timetable and capacity have not been confirmed. The centre is not being presented as open for admissions.',
      },
      {
        title: 'Make an enquiry',
        text: 'Students and families can ask about the planned centre. An enquiry does not reserve a place or confirm eligibility; we will discuss what information is available.',
      },
    ],
    actions: [
      {
        label: 'Enquire about the centre',
        message: 'I would like to enquire about the Tuition Centre currently in development.',
        messagePrompt: 'DESCRIBE THE LEARNING SUPPORT YOU NEED OR YOUR QUESTIONS',
      },
    ],
    enquiryNote: 'Let us know what learning support you are looking for. Please avoid sending sensitive student information or documents.',
  },
];
