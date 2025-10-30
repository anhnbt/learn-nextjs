import { useParams } from 'next/navigation';

export default function BlogDetail() {
  const params = useParams();

  return <h1>Blog Detail Page</h1>;
}
