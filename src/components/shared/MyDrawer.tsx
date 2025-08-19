import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "../ui/button";

type drawerProps = {
  title: string;
  opened?: boolean;
  onOpen?: () => void;
  onsubmit: () => void;
  onclose: () => void;
  children?: React.ReactNode;
};

const MyDrawer = ({
  title,
  onsubmit,
  onOpen,
  opened,
  onclose,
  children,
}: drawerProps) => {
  return (
    <Drawer
      direction="right"
      open={opened}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          onclose();
        }
      }}
    >
      <DrawerTrigger onClick={onOpen}>
        <div className="btn btn-blue">{title}</div>
      </DrawerTrigger>
      <DrawerContent className="p-4">
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
        </DrawerHeader>
        <DrawerDescription>
          Fill in the details below to add a new event.
        </DrawerDescription>
        {children}
        <DrawerFooter>
          <Button
            onClick={() => {
              onsubmit();
              onclose();
            }}
          >
            Save
          </Button>
          <DrawerClose>
            <Button variant="outline" className="w-full" onClick={onclose}>
              Close
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};

export default MyDrawer;
