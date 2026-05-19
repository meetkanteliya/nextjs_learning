export default async function DynamicProduct({
    params,
  }: {
    params: Promise<{ id: string }>;
  }) {
  
    const { id } = await params;
  
    return (
      <div>
        <h1 className="text-center bg-light-blue-500 p-4 rounded-xl white">this page for dynamic products we offers for you</h1>
  
        <h2 className="text-center bg-light-blue-500 p-4 rounded-xl white">Product ID: {id}</h2>
      </div>
    );
  }