
type Props = {
    params: Promise<{id: string;}>;
}


async function JobDetailsPage({params}: Props){
    // const {id} = await params;
    // console.log(id);
    return (
        <div className="flex flex-col justify-center items-center h-screen">
            <h1 className="text-4xl font-bold">Job Details</h1>
            <div className="flex flex-col justify-center items-center border border-gray-400 rounded-md px-2 py-1">
                <h1 className="text-2xl font-bold">Frontend Engineer</h1>
                <p className="text-gray-500">Remote Position</p>
                <p className="text-gray-500">We are Looking for an engineer with 3 years experinece in React js Library and Next framework</p>
            </div>
        </div>
    );
}

export default JobDetailsPage;