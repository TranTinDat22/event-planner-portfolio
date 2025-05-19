import { Event } from "@/types/eventTypes";

interface DateTimeTextProps {
    event: Event;
}
const DateTimeText: React.FC<DateTimeTextProps> = ({ event }) => {
    return (
        <div className="flex flex-col text-zinc-500 text-xl leading-relaxed">
            <div>
                <span className="font-bold">Date:</span>
                <span className="ml-1 font-normal">
                    {new Date(event.date).toLocaleDateString()}
                </span>
            </div>
            <div>
                <span className="font-bold">Time:</span>
                <span className="ml-1 font-normal">
                    {event.startTime} - {event.endTime}
                </span>
            </div>
        </div>
    );
};

export default DateTimeText;
