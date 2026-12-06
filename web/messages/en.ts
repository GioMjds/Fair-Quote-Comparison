// Every user-facing string lives here so another language can be added later.
export const m = {
  app: {
    name: "Fair Quote",
    skipToContent: "Skip to content",
  },
  common: {
    loading: "Loading...",
    tryAgain: "Try again",
    comingSoon: "This page is being built. Check back in the next update.",
    signIn: "Sign in",
    signUp: "Create an account",
    openApp: "Open my account",
  },
  errors: {
    title: "Something went wrong",
    body: "We could not load this page. The service may be unavailable.",
    notFoundTitle: "Page not found",
    notFoundBody:
      "We could not find this page. It may have been removed, or it belongs to another account.",
    notFoundAction: "Go to my home page",
  },
  nav: {
    label: "Main",
    myRequests: "My requests",
    newRequest: "New request",
    jobs: "Jobs",
    myQuotes: "My quotes",
    profile: "Profile",
    contractors: "Contractors",
    deletionRequests: "Deletions",
    account: "Account",
  },
  mock: {
    banner: "Prototype with sample data. Nothing you enter is saved.",
    switchLabel: "View as",
    switchAction: "Switch",
    personas: {
      none: "New user (no role yet)",
      homeowner: "Homeowner",
      contractor: "Contractor (verified)",
      contractorPending: "Contractor (not yet verified)",
      admin: "Admin",
    },
  },
  landing: {
    title: "Compare aircon cleaning quotes, line by line.",
    lead: "Post one job. Contractors price the same checklist, so you can see exactly what each quote includes before you choose.",
    stepsLabel: "How it works",
    steps: [
      "Describe your aircon units once. Every contractor quotes the same list: labor, freon, parts, travel fee, warranty and how long the price holds.",
      "Contractors are checked by our team before they can send a quote.",
      "Compare the quotes side by side and accept the one you want.",
    ],
    privacy:
      "Your phone number and exact address stay hidden. Only the contractor whose quote you accept receives them.",
    privacyLink: "Read the privacy notice",
  },
  privacy: {
    title: "Privacy notice",
    placeholder:
      "This is a placeholder notice for the prototype. The final notice will follow the Philippine Data Privacy Act of 2012 (RA 10173).",
    sections: [
      {
        heading: "What we collect",
        body: "Your email address and role. Homeowners also give a phone number and the exact service address for each job.",
      },
      {
        heading: "Who sees it",
        body: "Contractors see only the barangay and the job details. Your phone number and exact address go only to the contractor whose quote you accept.",
      },
      {
        heading: "Deleting your data",
        body: "You can ask us to delete your data from your account page.",
      },
    ],
  },
  onboarding: {
    title: "Set up your account",
    lead: "Tell us how you will use Fair Quote.",
    legend: "Which describes you?",
    permanent:
      "You can choose only once. Your role cannot be changed later on this account.",
    options: {
      homeowner: {
        label: "Homeowner",
        hint: "I want quotes for cleaning my aircon units.",
      },
      contractor: {
        label: "Contractor",
        hint: "I clean aircon units and want to send quotes.",
      },
    },
    submit: "Continue",
    submitting: "Saving...",
    errors: {
      signedOut: "You are signed out. Sign in and try again.",
      invalid: "Choose homeowner or contractor.",
      alreadySet: "Your role is already set.",
      failed: "We could not save your role. Try again.",
    },
  },
  account: {
    title: "Your account",
    role: "Role",
    email: "Email",
    accountId: "Account ID",
    roles: { homeowner: "Homeowner", contractor: "Contractor", admin: "Admin" },
    devDetails: "Developer details (dev only)",
    copyToken: "Copy session token",
    tokenCopied: "Copied. The token expires in about a minute.",
    tokenFailed: "Could not copy the token.",
  },
  pages: {
    requests: "My requests",
    jobs: "Open jobs",
    adminContractors: "Contractors to verify",
  },
} as const;
