// const PostCard = ({ post }) => {
//   return (
//     <div className="min-w-90 bg-transparent">
//       {/* Media */}
//       <div className="relative rounded-2xl overflow-hidden h-60">
//         {post.type === "image" ? (
//           <img
//             src={post.src}
//             alt={post.title}
//             className="w-full h-full object-cover"
//           />
//         ) : (
//           <video
//             src={post.src}
//             className="w-full h-full object-cover"
//             muted
//             loop
//             autoPlay
//           />
//         )}

//         <span className="absolute top-4 left-4 bg-white text-xs px-3 py-1 rounded-full">
//           {post.category}
//         </span>

//         <button className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#f1e56b] flex items-center justify-center">
//           ↗
//         </button>
//       </div>

//       {/* Meta */}
//       <div className="flex items-center gap-4 text-xs text-gray-500 mt-4">
//         <span>📅 March 28, 2024</span>
//         <span>👤 Admin</span>
//       </div>

//       {/* Title */}
//       <h3 className="font-semibold text-[#404A3D] mt-3 leading-snug">
//         {post.title}
//       </h3>
//     </div>
//   );
// };
// export default PostCard;

const PostCard = ({ post }) => {
  return (
    <div>
      {/* Media */}
      <div className="relative h-60 rounded-2xl overflow-hidden">
        {post.type === "image" ? (
          <img
            src={post.src}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <video
            src={post.src}
            muted
            loop
            // autoPlay
            preload="metadata"
            playsInline
            className="w-full h-full object-cover"
          />
        )}

        <span className="absolute top-4 left-4 bg-white text-xs px-3 py-1 rounded-full">
          {post.category}
        </span>

        <span className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#f1e56b] flex items-center justify-center">
          ↗
        </span>
      </div>

      {/* Meta */}
      <div className="flex items-center gap-4 text-xs text-gray-500 mt-4">
        <span>📅 March 28, 2024</span>
        <span>👤 Admin</span>
      </div>

      {/* Title */}
      <h3 className="font-semibold text-[#404A3D] mt-3 leading-snug">
        {post.title}
      </h3>
    </div>
  );
};
export default PostCard;
