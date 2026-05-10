import NextPageButton from "./NextPageButton";
import {render,screen} from "@testing-library/react";
import "@testing-library/jest-dom";



jest.mock("next/navigation", () => ({
    useRouter: () => ({
        push: jest.fn(),
        replace: jest.fn(),
        pathname: "/",
        query: {},
    }),
    usePathname: () => "/",

}));


test("NextButton show me txt",()=>{
    render(<NextPageButton text="Click me" />);
    expect(screen.getByText("Click me")).toBeInTheDocument();
});

