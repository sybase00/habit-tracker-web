import LifeInMonths from '../../components/LifeInMonths';

interface LifeTabProps {
  userName: string;
  birthday: string;
}

export default function LifeTab({ userName, birthday }: LifeTabProps) {
  return <LifeInMonths userName={userName} birthday={birthday} />;
}
