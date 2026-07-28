import { Link } from 'react-router';

export const renderContentWithMentions = (content) => {
  return content.split(/(@[a-zA-Z0-9_]{3,30})/g).map((part, index) => {
    if (part.startsWith('@')) {
      return (
        <Link
          key={index}
          to={'/u/' + part.slice(1).toLowerCase()}
          className="text-primary hover:underline"
        >
          {part}
        </Link>
      );
    }
    return part;
  });
};
