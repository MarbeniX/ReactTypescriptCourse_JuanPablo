// app/test/[id]/page.tsx
export default async function Page({ params }: { params: { id: string } }) {
  return <p>ID: {params.id}</p>;
}
