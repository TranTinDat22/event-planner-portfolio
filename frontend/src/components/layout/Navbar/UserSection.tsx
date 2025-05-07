import React from "react";
import { navigate } from "../../../helpers/navigate";

type Props = {
    src: string;
    userId: string;
};

const UserSection: React.FC<Props> = ({ src, userId }) => {
    const handleClick = (userId: string) => {
        navigate(`/${userId}/user-detail`); // Navigate to the user's personal UserDetail page
    };

    return (
        <div
            className="flex justify-start items-center cursor-pointer"
            onClick={() => handleClick(userId)}
        >
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 inline-flex flex-col justify-center items-center overflow-hidden rounded-full">
                <img
                    src={src}
                    alt="User Avatar"
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    );
};

export default UserSection;
