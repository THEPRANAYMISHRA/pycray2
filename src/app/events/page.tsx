"use client";
import { DatePicker } from "@/components/shared/DatePicker";
import MyDrawer from "@/components/shared/MyDrawer";
import { Input } from "@/components/ui/input";
import { useEffect, useState } from "react";

type Event = { name: string; date: string };

const Page = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [events, setEvents] = useState<Event[]>([
    { name: "Sample Event", date: "2023-10-01" },
  ]);

  // Load from localStorage on first render
  useEffect(() => {
    const stored = localStorage.getItem("events");
    if (stored) {
      setEvents(JSON.parse(stored) || []);
    }
  }, []);

  // Persist to localStorage whenever events change
  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const onSubmit = () => {
    if (!name || !date) return;
    setEvents([...events, { name, date }]);
    setName("");
    setDate("");
  };

  return (
    <div className="max-w-lg mx-auto p-6 space-y-4 w-full">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Events Page</h1>
        <MyDrawer
          title="Add Event"
          opened={isOpen}
          onOpen={() => setIsOpen(true)}
          onClose={() => setIsOpen(false)}
          onclose={() => {
            setName("");
            setDate("");
            setIsOpen(false);
          }}
          onsubmit={onSubmit}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit();
            }}
            className="space-y-4"
          >
            <Input
              placeholder="Event Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <DatePicker onChange={(val: any) => setDate(val)} />
          </form>
        </MyDrawer>
      </div>

      <div className="space-y-2">
        {events.map((ev, i) => (
          <div key={i} className="border rounded p-3 bg-gray-50">
            {ev.name} – {ev.date}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;
