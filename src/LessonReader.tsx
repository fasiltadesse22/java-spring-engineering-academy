import ReactMarkdown,{type Components} from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {getLesson,type Lesson} from './lessonRegistry';
import ExecutionLab from './ExecutionLab';
import NamespaceLab from './NamespaceLab';
import BuildFeedbackLab from './BuildFeedbackLab';
import {buildInterviewItems} from './buildFeedbackModel';
import NumericLab from './NumericLab';
import {numericInterviewItems} from './numericModel';
import InterviewPractice from './InterviewPractice';
import {namespaceInterviewItems} from './namespaceModel';
const components:Components={table:({node:_node,children,...props})=><div className="table-scroll" tabIndex={0} role="region" aria-label="Lesson table"><table {...props}>{children}</table></div>};
const interactiveComponents={execution:ExecutionLab,namespace:NamespaceLab,build:BuildFeedbackLab,numeric:NumericLab};
export default function LessonReader({lesson}:{lesson:Lesson}){
 const [before,after='']=lesson.manuscript.split(lesson.interactiveMarker);
 const [main,english='']=after.split(lesson.assessmentHeading);
 const Interactive=interactiveComponents[lesson.interactiveKind];
 const next=getLesson(lesson.nextPart);
 return <article className="prose lesson-prose" aria-label={'Complete lesson '+lesson.id} id={'lesson-'+lesson.id}>
   <div className="lesson-top"><a href={'#blueprint-part-'+lesson.id}>← Blueprint scope</a><span>Authored lesson · learner mastery unassessed</span></div>
   <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{before??''}</ReactMarkdown>
   <Interactive/>
   <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{main??''}</ReactMarkdown>
   <InterviewPractice items={lesson.interactiveKind==='namespace'?namespaceInterviewItems:lesson.interactiveKind==='build'?buildInterviewItems:lesson.interactiveKind==='numeric'?numericInterviewItems:undefined}/>
   <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{english?lesson.assessmentHeading+english:''}</ReactMarkdown>
   <footer className="reading-footer"><a href={next?.href??'#blueprint-part-'+lesson.nextPart}>{next?'Next lesson':'Next planned part'} {lesson.nextPart} →</a><a href={lesson.href}>Back to lesson ↑</a></footer>
 </article>;
}
