// Typing Effect Logic
import React from 'react';

export const useTypingEffect = (roles, speed = 100) => {
  const [displayText, setDisplayText] = React.useState('');
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [loopNum, setLoopNum] = React.useState(0);

  React.useEffect(() => {
    let timer;
    const current = roles[loopNum % roles.length];

    if (!isDeleting) {
      if (displayText === current) {
        timer = setTimeout(() => setIsDeleting(true), 2000);
      } else {
        timer = setTimeout(() => {
          setDisplayText(current.substring(0, displayText.length + 1));
        }, speed);
      }
    } else {
      if (displayText === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      } else {
        timer = setTimeout(() => {
          setDisplayText(current.substring(0, displayText.length - 1));
        }, speed / 2);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, loopNum, roles, speed]);

  return displayText;
};
