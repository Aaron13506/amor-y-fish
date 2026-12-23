// next
import Link from 'next/link';

// components
import SocialMediaIcon from './SocialMediaIcon';

// social media data
import socialMedia from '@/data/social-media.json';

const SocialMediaLinks = () => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {socialMedia.map((item) => (
        <Link
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          key={item.id}
          title={`${item.id} ${item.handle}`}
          className="group flex items-center gap-3 rounded-full border border-borderGray bg-tobaccoDark px-4 py-2.5 text-brightWhite transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
        >
          <span className="text-xl">
            <SocialMediaIcon id={item.id} />
          </span>
          <span className="text-sm tracking-wide">
            <span className="sr-only">{item.id} </span>
            {item.handle}
          </span>
        </Link>
      ))}
    </div>
  );
};

export default SocialMediaLinks;
