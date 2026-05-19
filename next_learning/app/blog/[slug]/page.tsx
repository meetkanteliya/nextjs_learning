export default async function BlogPage({params,}: {params: Promise<{slug: string}>})

{

    const {slug} = await params;

    return(

        <div>

            <h1 className="text-center bg-light-blue-500 p-4 rounded-xl white">Blog Page: {slug}</h1>
        </div>
    )

}