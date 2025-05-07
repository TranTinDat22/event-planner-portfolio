// import {
//     Box,
//     Button,
//     Card,
//     CardContent,
//     Avatar,
//     Typography,
//     TablePagination,
//   } from "@mui/material";
//   import { useState } from "react";
  
//   import { useTheme, useMediaQuery } from "@mui/material";
//   import useFollowStore from "../../current_following/following";
  
//   export interface user {
//     id: number;
//     name: string;
//     avatar: string;
//   }
  
//   export interface Props {
//     items: user[];
//     isFollowing: boolean;
//     heading: string;
//     isLoginedPerson: boolean;
//   }
  
//   export default function MyGridList({
//     items,
//     isFollowing,
//     heading,
//     isLoginedPerson,
//   }: Props) {
//     const { deleteFollowing, addFollowing } = useFollowStore();
//     const [page, setPage] = useState(0);
//     const [rowsPerPage, setRowsPerPage] = useState(10);
//     const theme = useTheme();
//     const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  
//     const { getAllFollowing, getAllFollowers } = useFollowStore();
//     let followingList = getAllFollowing();
//     let followersList = getAllFollowers();
  
//     const handleChangePage = (event: unknown, newPage: number) => {
//       setPage(newPage);
//     };
  
//     const handleChangeRowsPerPage = (
//       event: React.ChangeEvent<HTMLInputElement>
//     ) => {
//       setRowsPerPage(parseInt(event.target.value, 10));
//       setPage(0);
//     };
  
//     console.log(getAllFollowing());
//     const paginatedItems = items.slice(
//       page * rowsPerPage,
//       page * rowsPerPage + rowsPerPage
//     );
  
//     return (
//       <Box
//         sx={{
//           width: "100%",
//           height: "300px",
//           minHeight: "200px",
//           boxShadow: "0px 5px 5px 1px rgba(0, 0, 0, 0.2)",
//           // display: "flex",
//           // justifyContent: "flex-end",
//           // marginBottom: "20px",
//         }}
//       >
//         <div className="bg-white w-full h-16 rounded-t-lg flex items-center justify-start px-8 text-xl font-semibold">
//           <span className="font-semibold text-xl">
//             {heading}
//             {isFollowing && items.length > 1 ? "s" : ""}
//             {!isFollowing && items.length > 1 ? "s" : ""}
//           </span>
//           <span className="text-gray-500 text-xl ml-4">
//             {isFollowing ? items.length : items.length}
//           </span>
//         </div>
  
//         <Box
//           sx={{
//             width: "100%",
//             bgcolor: "#1EA398",
//             height: "100%",
//             p: 2,
//             mx: 2,
//             display: "flex",
//             flexDirection: "column",
//             justifyContent: "space-between",
//             borderRadius: "0 0 10px 10px",
//             position: "relative",
//             right: "16px",
//             // flexWrap: "wrap",
//           }}
//         >
//           <Box
//             sx={{
//               // flexGrow: 1,
//               overflowY: "auto",
//               // pr: 1,
//               width: "100%",
//               // height: "100%",
//               // display: "flex",
//               // flexWrap: "wrap",
//             }}
//           >
//             <Box
//               sx={{
//                 // flexGrow: 1,
//                 // overflowY: "auto",
//                 // display: "flex",
//                 display: "grid",
//                 gridTemplateColumns: useMediaQuery(theme.breakpoints.down("lg"))
//                   ? "auto"
//                   : "auto auto",
//                 // flexDirection: "column",
//                 gap: 3,
//                 // justifyContent: "start",
//                 width: "100%",
//                 flexWrap: "wrap",
//               }}
//             >
//               {paginatedItems.map((item, index) => (
//                 <Card
//                   key={item.id}
//                   sx={{
//                     display: "flex",
//                     alignItems: "center",
//                     p: 2,
//                     // height: "80px",
//                     height: "60px",
//                     // width: {
//                     //   xs: "100%",
//                     //   lg: "350px",
//                     //   xl: "400px",
//                     // },
//                     bgcolor: "#B7DBD8",
//                     borderRadius: 3,
//                     // mb: 2,
//                     // ml: {
//                     //   xs: "20px",
//                     //   lg: index % 2 === 0 ? "30px" : "45px",
//                     // },
//                   }}
//                 >
//                   <Avatar
//                     src={item.avatar}
//                     alt={item.name}
//                     // sx={{ width: 56, height: 56, mr: 2 }}
//                     sx={{ width: 40, height: 40, mr: 2 }}
//                   />
//                   <CardContent sx={{ flexGrow: 1, p: 0 }}>
//                     <Typography variant="subtitle1" noWrap>
//                       {item.name}
//                     </Typography>
//                   </CardContent>
                 
//                   {isLoginedPerson &&
//                     (isFollowing ||
//                       !getAllFollowing().some((u) => u.id === item.id)) && (
//                       <Button
//                         size="small"
//                         variant="contained"
//                         sx={{ borderRadius: 999, bgcolor: "#016D75" }}
//                         onClick={
//                           isFollowing
//                             ? () =>
//                                 deleteFollowing({
//                                   id: item.id,
//                                   name: item.name,
//                                   avatar: item.avatar,
//                                 })
//                             : () =>
//                                 addFollowing({
//                                   id: item.id,
//                                   name: item.name,
//                                   avatar: item.avatar,
//                                 })
//                         }
//                       >
//                         {isFollowing ? "Unfollow" : "Follow Back"}
//                       </Button>
//                     )}
//                 </Card>
//               ))}
//             </Box>
//           </Box>
  
//           <Box
//             sx={{
//               display: "flex",
//               justifyContent: "space-between",
//               flexWrap: "wrap",
//               alignItems: "center",
//               mt: 1,
//               px: 1,
//               bgcolor: "white",
//               borderRadius: 1,
//               boxShadow: "0px -5px 10px 1px rgba(0, 0, 0, 0.3)",
//               width: "100%",
//               height: "50px",
//             }}
//           >
//             <Typography
//               variant="subtitle2"
//               sx={{ p: 1, display: { xs: "none", sm: "block" } }}
//             >
//               {items.length} items
//             </Typography>
//             <TablePagination
//               component="div"
//               count={items.length}
//               page={page}
//               onPageChange={handleChangePage}
//               rowsPerPage={rowsPerPage}
//               onRowsPerPageChange={handleChangeRowsPerPage}
//               labelRowsPerPage={isSmallScreen ? "" : "Items per page:"}
//               rowsPerPageOptions={isSmallScreen ? [] : [10, 15, 20]}
//               sx={{
//                 border: "none",
//                 ".MuiTablePagination-toolbar": {
//                   p: 0,
//                 },
//                 ".MuiTablePagination-selectLabel, .MuiTablePagination-displayedRows":
//                   {
//                     m: 0,
//                   },
//               }}
//             />
//           </Box>
//         </Box>
//       </Box>
//     );
//   }