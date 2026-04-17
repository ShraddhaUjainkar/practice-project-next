import { Card } from "@/interface-adapters/components/ui/Card";
import { PostController } from "@/infrastructure/controllers/PostController";
import Image from "next/image";
export default async function Page() {
  const postController = new PostController();
  const posts = await postController.handleGetPosts();

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <Card>
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-gray-200" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">Shraddha</p>
              <p className="truncate text-xs text-gray-600">
                Product-minded developer
              </p>
            </div>
          </div>
          <div className="mt-4 space-y-2 text-sm text-gray-700">
            <p className="flex items-center justify-between">
              <span>Profile views</span>
              <span className="font-semibold text-blue-700">128</span>
            </p>
            <p className="flex items-center justify-between">
              <span>Connections</span>
              <span className="font-semibold text-blue-700">412</span>
            </p>
          </div>
        </Card>
      </aside>

      <section className="lg:col-span-6">
        <div className="space-y-4">
          <Card>
            <p className="text-sm font-semibold">Start a post</p>
            <div className="mt-3 flex gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-200" />
              <input
                className="w-full rounded-full border border-gray-200 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
                placeholder="What do you want to talk about?"
              />
            </div>
          </Card>

          {posts.map((post) => (
            <Card key={post.id}>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 overflow-hidden rounded-full bg-gray-200">
                  <Image
                    src={post.user.photo || "/default-avatar.png"} // Always have a fallback
                    alt={post.user.name || "User avatar"}
                    width={48}
                    height={48}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs text-gray-600">
                    {post.user.name}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-gray-800">{post.body}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-gray-600">
                <span>{post.comment_count} comments</span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <aside className="lg:col-span-3">
        <Card>
          <p className="text-sm font-semibold">News</p>
          <ul className="mt-3 space-y-2 text-sm text-gray-800">
            <li className="rounded-lg bg-gray-50 px-3 py-2">
              AI tooling: teams standardize prompts
            </li>
            <li className="rounded-lg bg-gray-50 px-3 py-2">
              Frontend: Tailwind v3 patterns still dominate
            </li>
            <li className="rounded-lg bg-gray-50 px-3 py-2">
              Careers: hiring improves for full-stack roles
            </li>
          </ul>
        </Card>
      </aside>
    </div>
  );
}
