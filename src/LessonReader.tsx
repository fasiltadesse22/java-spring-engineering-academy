import ReactMarkdown,{type Components} from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type {Lesson} from './lessonRegistry';
import ExecutionLab from './ExecutionLab';
import InterviewPractice from './InterviewPractice';
const components:Components={table:({node:_node,children,...props})=><div className="table-scroll" tabIndex={0} role="region" aria-label="Lesson table"><table {...props}>{children}</table></div>};
export default function LessonReader({lesson}:{lesson:Lesson}){
 const [before,after='']=lesson.manuscript.split('<!-- interactive:execution-pipeline -->');
 const interviewMarker='## 12. Technical English and PR communication';
 const [main,english='']=after.split(interviewMarker);
 return <article className="prose lesson-prose" aria-label={'Complete lesson '+lesson.id} id={'lesson-'+lesson.id}>
   <div className="lesson-top"><a href="#blueprint-part-1.1.1">← Blueprint scope</a><span>Authored lesson · learner mastery unassessed</span></div>
   <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{before??''}</ReactMarkdown>
   <ExecutionLab/>
   <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{main??''}</ReactMarkdown>
   <InterviewPractice/>
   <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>{english?interviewMarker+english:''}</ReactMarkdown>
   <footer className="reading-footer"><a href="#blueprint-part-1.1.2">Next planned part 1.1.2 →</a><a href={lesson.href}>Back to lesson ↑</a></footer>
 </article>;
}
