import BlogCard from "./components/BlogCard";

interface BlogProp {
    params: { id: string; title: string };
}

export default function BlogDetail({ params }: BlogProp) {
    return (
        <div>
            <BlogCard title={params.title} description={params.id} />
        </div>

    );
}
