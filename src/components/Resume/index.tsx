import React from 'react';
import { useLang } from '../../providers/LangPreference';

type ResumeProps = React.HTMLAttributes<HTMLDivElement>;

/** Short bio/summary section about the author. */
function Resume(props: ResumeProps) {
  const { messages } = useLang();

  return (
    <div {...props}>
      <h4 className="contentText">
        {messages.resume}
      </h4>
    </div>
  );
}

export default Resume;
