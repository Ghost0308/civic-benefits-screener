import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Screener } from "./Screener";

function group(name: RegExp) {
  return screen.getByRole("group", { name });
}

async function choose(
  user: ReturnType<typeof userEvent.setup>,
  groupName: RegExp,
  option: string | RegExp,
) {
  await user.click(within(group(groupName)).getByRole("radio", { name: option }));
}

async function fillAbout(
  user: ReturnType<typeof userEvent.setup>,
  overrides: {
    age?: string;
    gender?: string;
    area?: string | RegExp;
    category?: string;
  } = {},
) {
  await user.type(screen.getByLabelText(/Your age/), overrides.age ?? "34");
  await choose(user, /^Gender/, overrides.gender ?? "Female");
  await choose(user, /Where does your household live/, overrides.area ?? /Rural area/);
  await user.selectOptions(
    screen.getByLabelText(/Social category/),
    overrides.category ?? "sc",
  );
}

async function fillHousehold(
  user: ReturnType<typeof userEvent.setup>,
  options: {
    income?: string;
    incomeUnknown?: boolean;
    rationCard?: string;
    taxPayer?: string;
    girlChild?: string;
  } = {},
) {
  if (options.incomeUnknown) {
    await user.click(screen.getByLabelText(/don.t know the exact amount/i));
  } else {
    await user.type(
      screen.getByLabelText(/Annual household income/),
      options.income ?? "1,80,000",
    );
  }
  await choose(user, /BPL, priority, or Antyodaya/, options.rationCard ?? "Yes");
  await choose(user, /pay income tax/i, options.taxPayer ?? "No");
  await choose(
    user,
    /girl child under 10/i,
    options.girlChild ?? "No",
  );
}

async function fillWork(
  user: ReturnType<typeof userEvent.setup>,
  options: {
    occupation?: string;
    land?: string;
    lpg?: string;
    bank?: string;
    studying?: string;
    studyLevel?: string;
  } = {},
) {
  await user.selectOptions(
    screen.getByLabelText(/Main occupation/),
    options.occupation ?? "farmer",
  );
  await choose(user, /cultivable agricultural land/i, options.land ?? "Yes");
  await choose(
    user,
    /already have an LPG connection/i,
    options.lpg ?? "No",
  );
  await choose(
    user,
    /savings bank or post office account/i,
    options.bank ?? "Yes",
  );
  await choose(
    user,
    /studying after Class 10/i,
    options.studying ?? "No",
  );
  if (options.studying === "Yes") {
    await user.selectOptions(
      screen.getByLabelText(/What course are they studying/),
      options.studyLevel ?? "undergraduate",
    );
  }
}

async function completeHappyPath(user: ReturnType<typeof userEvent.setup>) {
  await fillAbout(user);
  await user.click(screen.getByRole("button", { name: /Continue/ }));
  await fillHousehold(user);
  await user.click(screen.getByRole("button", { name: /Continue/ }));
  await fillWork(user);
  await user.click(screen.getByRole("button", { name: /See my assessment/ }));
}

describe("Screener", () => {
  beforeEach(() => {
    vi.mocked(window.print).mockClear();
  });

  it("opens on the first section with privacy context", () => {
    render(<Screener />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Eligibility check" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "About you" }),
    ).toBeInTheDocument();
    expect(screen.getAllByText("Section 1 of 3").length).toBeGreaterThan(0);
    expect(screen.getByText(/Answers stay in this tab/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /Start the check|Continue/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
  });

  it("validates the first section, focuses the summary, and links to each field", async () => {
    const user = userEvent.setup();
    render(<Screener />);

    await user.click(screen.getByRole("button", { name: /Continue/ }));

    const summaryHeading = screen.getByRole("heading", {
      name: "4 answers need attention",
    });
    await waitFor(() => expect(summaryHeading).toHaveFocus());

    const summary = screen.getByRole("alert");
    expect(within(summary).getByRole("link", { name: /Enter your age/ })).toHaveAttribute(
      "href",
      "#field-age",
    );
    expect(
      within(summary).getByRole("link", { name: /Select an option/ }),
    ).toHaveAttribute("href", "#field-gender");
    expect(
      within(summary).getAllByRole("link").map((link) => link.textContent),
    ).toEqual([
      "Enter your age.",
      "Select your category, or choose \"Prefer not to say\".",
      "Select an option.",
      "Select rural or urban.",
    ]);
    expect(screen.getByLabelText(/Your age/)).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(screen.getByLabelText(/Your age/)).toHaveAccessibleDescription(
      /Enter your age/,
    );
    expect(screen.getByRole("group", { name: /^Gender/ })).toHaveAccessibleDescription(
      /Select an option/,
    );

    await user.type(screen.getByLabelText(/Your age/), "34");
    await user.click(screen.getByRole("button", { name: /Continue/ }));
    expect(
      screen.getByRole("heading", { name: "3 answers need attention" }),
    ).toBeInTheDocument();
  });

  it("keeps a live case-file summary in the side rail and follows the error order", async () => {
    const user = userEvent.setup();
    render(<Screener />);

    const rail = screen.getByTestId("file-rail");
    expect(
      within(rail).getByText(/Your answers will appear here/i),
    ).toBeInTheDocument();

    await fillAbout(user);
    expect(within(rail).getByText("34")).toBeInTheDocument();
    expect(within(rail).getByText("Female")).toBeInTheDocument();
    expect(within(rail).getByText("Scheduled Caste (SC)")).toBeInTheDocument();
    expect(within(rail).getByText("Rural area")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Continue/ }));
    await fillHousehold(user);
    expect(within(rail).getByText(/₹/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Continue/ }));
  });

  it("moves through all three sections and produces a mixed assessment", async () => {
    const user = userEvent.setup();
    render(<Screener />);

    await fillAbout(user);
    await user.click(screen.getByRole("button", { name: /Continue/ }));

    const householdHeading = screen.getByRole("heading", {
      level: 2,
      name: "Household",
    });
    await waitFor(() => expect(householdHeading).toHaveFocus());
    expect(screen.getAllByText("Section 2 of 3").length).toBeGreaterThan(0);

    await fillHousehold(user);
    await user.click(screen.getByRole("button", { name: /Continue/ }));

    const workHeading = screen.getByRole("heading", {
      level: 2,
      name: "Work and study",
    });
    await waitFor(() => expect(workHeading).toHaveFocus());

    await fillWork(user);
    await user.click(screen.getByRole("button", { name: /See my assessment/ }));

    const resultsHeading = screen.getByRole("heading", {
      level: 1,
      name: "Your eligibility assessment",
    });
    await waitFor(() => expect(resultsHeading).toHaveFocus());

    expect(screen.getByText("4", { selector: "dd" })).toBeInTheDocument();
    expect(screen.getByText("1", { selector: "dd" })).toBeInTheDocument();
    expect(screen.getByText("2", { selector: "dd" })).toBeInTheDocument();

    expect(screen.getByTestId("section-likely")).toBeInTheDocument();
    expect(screen.getByTestId("section-check")).toBeInTheDocument();
    expect(screen.getByTestId("section-unlikely")).toBeInTheDocument();

    const pmKisan = screen.getByTestId("scheme-pm-kisan");
    expect(within(pmKisan).getByText("Likely")).toBeInTheDocument();
    expect(
      within(pmKisan).getByText(/₹6,000 per year/i),
    ).toBeInTheDocument();
    expect(
      within(pmKisan).getByRole("link", { name: /official portal/i }),
    ).toHaveAttribute("href", "https://pmkisan.gov.in/");

    const scholarship = screen.getByTestId("scheme-post-matric-scholarship");
    expect(within(scholarship).getByText("Not a match")).toBeInTheDocument();

    const unlikelySection = screen.getByTestId("section-unlikely");
    await user.click(
      within(unlikelySection).getByText("Probably not a match"),
    );
    expect(unlikelySection).toHaveAttribute("open");

    await user.click(screen.getByRole("button", { name: /Print or save as PDF/ }));
    expect(window.print).toHaveBeenCalledTimes(1);

    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
  });

  it("keeps answers when moving backwards between sections", async () => {
    const user = userEvent.setup();
    render(<Screener />);

    await fillAbout(user);
    await user.click(screen.getByRole("button", { name: /Continue/ }));
    await fillHousehold(user);

    await user.click(screen.getByRole("button", { name: "Back" }));
    expect(
      screen.getByRole("heading", { level: 2, name: "About you" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Your age/)).toHaveValue("34");
    expect(screen.getByLabelText(/Social category/)).toHaveValue("sc");

    await user.click(screen.getByRole("button", { name: /About you/ }));
    await user.click(screen.getByRole("button", { name: /Household/ }));
    expect(
      screen.getByRole("heading", { level: 2, name: "Household" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Annual household income/)).toHaveValue(
      "1,80,000",
    );
    expect(
      within(group(/BPL, priority, or Antyodaya/)).getByRole("radio", {
        name: "Yes",
      }),
    ).toBeChecked();
  });

  it("supports an unknown income and the post-matric study branch", async () => {
    const user = userEvent.setup();
    render(<Screener />);

    await fillAbout(user, { age: "20" });
    await user.click(screen.getByRole("button", { name: /Continue/ }));

    await user.click(screen.getByLabelText(/don.t know the exact amount/i));
    const income = screen.getByLabelText(/Annual household income/);
    expect(income).toBeDisabled();
    await choose(user, /BPL, priority, or Antyodaya/, "Yes");
    await choose(user, /pay income tax/i, "No");
    await choose(user, /girl child under 10/i, "Yes");
    await user.click(screen.getByRole("button", { name: /Continue/ }));

    await user.selectOptions(screen.getByLabelText(/Main occupation/), "student");
    await choose(user, /cultivable agricultural land/i, "No");
    await choose(user, /already have an LPG connection/i, "Yes");
    await choose(user, /savings bank or post office account/i, "Yes");

    await choose(user, /studying after Class 10/i, "Yes");
    expect(
      screen.getByLabelText(/What course are they studying/),
    ).toBeInTheDocument();
    await choose(user, /studying after Class 10/i, "No");
    expect(
      screen.queryByLabelText(/What course are they studying/),
    ).not.toBeInTheDocument();
    await choose(user, /studying after Class 10/i, "Yes");
    await user.selectOptions(
      screen.getByLabelText(/What course are they studying/),
      "undergraduate",
    );

    await user.click(screen.getByRole("button", { name: /See my assessment/ }));

    const scholarship = screen.getByTestId("scheme-post-matric-scholarship");
    expect(within(scholarship).getByText("Review")).toBeInTheDocument();
    expect(
      within(scholarship).getByText(/annual household income is needed/i),
    ).toBeInTheDocument();

    const sukanya = screen.getByTestId("scheme-sukanya-samriddhi");
    expect(within(sukanya).getByText("Likely")).toBeInTheDocument();
    expect(
      within(screen.getByTestId("scheme-pm-kisan")).getByText("Not a match"),
    ).toBeInTheDocument();
  });

  it("explains when there is no likely match", async () => {
    const user = userEvent.setup();
    render(<Screener />);

    await fillAbout(user, {
      age: "50",
      gender: "Male",
      area: /Urban area/,
      category: "general",
    });
    await user.click(screen.getByRole("button", { name: /Continue/ }));
    await fillHousehold(user, {
      income: "5,00,000",
      rationCard: "No",
      taxPayer: "Yes",
    });
    await user.click(screen.getByRole("button", { name: /Continue/ }));
    await fillWork(user, {
      occupation: "government",
      land: "No",
      lpg: "Yes",
      bank: "No",
      studying: "No",
    });
    await user.click(screen.getByRole("button", { name: /See my assessment/ }));

    expect(screen.getByText("0", { selector: "dd" })).toBeInTheDocument();
    expect(screen.getByText("6", { selector: "dd" })).toBeInTheDocument();
    expect(
      screen.getByText(/No scheme is a likely match from these answers/i),
    ).toBeInTheDocument();
    expect(
      within(screen.getByTestId("scheme-pm-jay")).getByText("Review"),
    ).toBeInTheDocument();
  });

  it("confirms before clearing the assessment and can start over", async () => {
    const user = userEvent.setup();
    render(<Screener />);

    await completeHappyPath(user);

    await user.click(screen.getByRole("button", { name: /^Start over$/ }));
    expect(
      screen.getByText(/This clears all answers and starts a new check/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Yes, start over" }),
    ).toHaveFocus();

    await user.click(screen.getByRole("button", { name: "Keep my answers" }));
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Your eligibility assessment",
      }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^Start over$/ }));
    await user.click(screen.getByRole("button", { name: "Yes, start over" }));

    await waitFor(() =>
      expect(
        screen.getByRole("heading", { level: 2, name: "About you" }),
      ).toBeInTheDocument(),
    );
    expect(screen.getByLabelText(/Your age/)).toHaveValue("");
    expect(
      screen.queryByRole("heading", {
        level: 1,
        name: "Your eligibility assessment",
      }),
    ).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
  });

  it("lets the user select schemes on results to build a compare link", async () => {
    const user = userEvent.setup();
    render(<Screener />);

    await completeHappyPath(user);

    const pmKisanCard = screen.getByTestId("scheme-pm-kisan");
    const ujjwalaCard = screen.getByTestId("scheme-ujjwala");

    await user.click(within(pmKisanCard).getByLabelText("Compare"));
    await user.click(within(ujjwalaCard).getByLabelText("Compare"));

    const compareLink = screen.getByRole("link", {
      name: /Compare selected \(2\)/,
    });
    expect(compareLink).toHaveAttribute(
      "href",
      "/compare?ids=pm-kisan,ujjwala",
    );
  });
});
