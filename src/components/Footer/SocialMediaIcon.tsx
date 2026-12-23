// icons
import { FaInstagram, FaTiktok } from 'react-icons/fa6';

const SocialMediaIcon = ({ id }: { id: string }) => {
  switch (id.toLowerCase()) {
    case 'instagram':
      return <FaInstagram />;
    case 'tiktok':
      return <FaTiktok />;
    default:
      return <></>;
  }
};

export default SocialMediaIcon;
