
export default async function SearchPage({searchParams}: {searchParams: {search: string}}) {
    const { search } = await searchParams
    console.log(search)
    
    return (
        <>
            SearchPage
        </>
    )
}
