import Link from "next/link";

export default function JobsPage() {
    return (
        <div className="flex flex-col justify-center items-center h-screen">
            <h1 className="text-4xl font-bold">Jobs</h1>
            <div className="flex flex-col justify-center items-center border border-gray-400 rounded-md px-2 py-1">
                <h1 className="text-2xl font-bold">Frontend Engineer</h1>
                <p className="text-gray-500">Remote Position</p>
                <Link className="bg-blue-500 text-white rounded px-4 py-2 hover:bg-blue-400" href={"/jobs/1"}>View Details</Link>
            </div>
        </div>
    );
}