// interface CreateEventStep2Props {
//   step: number;
//   data: {
//     title: string;
//     location: string;
//     date: string;
//     startTime: string;
//     endTime: string;
//     type: string;
//     status: string;
//     imageUrl: string;
//   };
//   errors: {
//     title?: string;
//     location?: string;
//     date?: string;
//     startTime?: string;
//     endTime?: string;
//     type?: string;
//     status?: string;
//   };
// }

// const CreateEventStep2 = () => {
//   return (
//     <>
//       {/* Step 2: Finish Your Form */}
//       {step === 2 && (
//         <>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <div>
//               <label className="block text-gray-700">Start Time</label>
//               <input
//                 type="time"
//                 name="startTime"
//                 value={data.startTime}
//                 onChange={handleChange}
//                 min={data.date === today ? nowTime : undefined}
//                 className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-gray-700">End Time</label>
//               <input
//                 type="time"
//                 name="endTime"
//                 value={data.endTime}
//                 onChange={handleChange}
//                 // disallow end time before the chosen start time
//                 min={data.startTime || undefined}
//                 className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 required
//               />
//             </div>
//           </div>

//           <div>
//             <label className="block text-gray-700">Type</label>
//             <select
//               name="type"
//               value={data.type}
//               onChange={handleChange}
//               className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
//                 errors.type
//                   ? "border-red-500"
//                   : "focus:ring-2 focus:ring-blue-400"
//               }`}
//             >
//               <option>Public</option>
//               <option>Private</option>
//             </select>{" "}
//             {errors.type && (
//               <p className="text-red-500 text-sm mt-1">{errors.type}</p>
//             )}
//           </div>

//           <div>
//             <label className="block text-gray-700">Status</label>
//             <select
//               name="status"
//               value={data.status}
//               onChange={handleChange}
//               className={`mt-1 w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
//                 errors.status
//                   ? "border-red-500"
//                   : "focus:ring-2 focus:ring-blue-400"
//               }`}
//             >
//               <option>Coming Soon</option>
//               <option>Ongoing</option>
//             </select>{" "}
//             {errors.status && (
//               <p className="text-red-500 text-sm mt-1">{errors.status}</p>
//             )}
//           </div>

//           <div>
//             <label className="block text-gray-700">Upload Event Images</label>
//             <input
//               type="file"
//               accept="image/*"
//               onChange={handleFileChange}
//               className="mt-1 w-full border rounded-md px-3 py-2 focus:outline-none"
//             />
//           </div>

//           <div className="flex justify-between">
//             <button
//               type="button"
//               onClick={prevStep}
//               className="px-6 py-2 border rounded text-gray-700 hover:bg-gray-100"
//             >
//               ← Back
//             </button>
//             <button
//               type="submit"
//               className="px-6 py-2 bg-blue-400 text-white rounded hover:bg-blue-500"
//             >
//               Submit Form →
//             </button>
//           </div>
//         </>
//       )}
//     </>
//   );
// };

// export default CreateEventStep2;
