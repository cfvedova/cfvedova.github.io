// Update the text and lists here as your portfolio grows.
// Text is rendered as plain text. Use separate strings for separate paragraphs.
// Links may be https:// URLs or relative paths such as tools/brain/index.html.
// Leave optional links empty until the destination exists.
window.PORTFOLIO = {
  name: "Conor Vedova",
  initials: "CV",
  tagline: "Personal & academic portfolio",
  photo: "profile.jpg",
  photoAlt: "Conor Vedova by the ocean",
  location: "", // Optional, e.g. "San Francisco, CA".
  email: "", // Optional. Adds an email link when filled in.
  github: "https://github.com/cfvedova",
  linkedin: "https://www.linkedin.com/in/conor-vedova/",
  scholar: "", // Optional Google Scholar profile.
  cv: "", // Add your PDF to the repository, then enter its relative path.

  about: {
    introduction: "Welcome to my personal and academic website. Here you’ll find my background, research interests, publications, and a growing collection of modeling tools.",
    // Replace these placeholder paragraphs with your biography when ready.
    background: [
      "My background spreads across many fields: Computer Science, Mathematics, Neuroscience, Psychiatry, Economics, and Biology",
      "Originally, in Undergrad, I studied Computer Science, with a Specialist in Machine Learning (ML), and a second Major in Mathematics at the University of Toronto. Here, I worked as a research assistant at the Vector Institute where I applied ML to cancer diagnosis and chemistry.",
      "After Undergrad, I worked in applied ML research at Google Ads where I designed and implemented modeling changes to very large ad streams, generating very high financial impact. My projects include techniques for online learning such as multi-horizon delayed feedback modeling, feature engineering, and 0-1 engineering projects.",
      "Now, I am working in computational neuroscience research. At Stanford University, I am currently at the Brain Stimulation Lab as a Research Data Analyst and the Brain Dynamics Lab where I am first-author on a paper decoding creative design states (More info can be found in my publications tab)."
    ],
    interestsIntroduction: "I have always been interested in brain-computer interfaces since highschool. Now, I am applying the computer science skills I have built for this purpose back to Computational Neuroscience with a focus in creating robust brain-computer interface devices and, therefore, neural decoders.",

    interests: [{title: "Robust brain-computer interfaces", description: "Interested in exploring methods for creating robust decoders, applicable across patients and sessions."},
                {title: "sEEG-guided DBS for treatment-resistant OCD", description: "Exploring causal machine learning for stimulus modeling."},
                {title: "Multi-modal latent respresentations for fMRI, EEG, and MRI", description: "Exploring CLIP-based approaches for creating latent spaces for combining fMRI, EEG, and MRI for the purpose of creating unified representations for accurate predictions for treatment-resistant depression."}]
  },

  // Newest first. Example publication:
  // { title: "Paper title", authors: "Conor Vedova, Coauthor",
  //   venue: "Journal or conference", year: "2026", description: "Optional summary.",
  //   links: [{ label: "Paper", url: "https://doi.org/..." },
  //           { label: "Code", url: "https://github.com/..." }] }
  publications: [{ title: "Decoding and Interpreting Design States from Continuous fMRI during Sketching", authors: "Vedova, C., Booras, A., Lee, Y., Auernhammer, J., Saggar, M.",
     venue: "Preprint", year: "2026", description: "Applying explainable (XAI) reccurent neural network decoders for decoding creative design states from fMRI.",
     links: [{ label: "Paper", url: "https://bdl.stanford.edu/papers/conor-dl.pdf" }] }]

  // Education is shown beneath Publications on the Publications page.
  education: [
    {
      institution: "University of Toronto",
      location: "Toronto, ON",
      period: "2017 - 2021",
      cgpa: "3.92/4",
      degree: "BS in Computer Science Specialist, with a Focus in Artificial Intelligence, and Mathematics Major",
      awards: [
        "Dean’s List Scholar (2019,2020, 2021)",
        "Graduated with High Distinction (Graduation)",
        "The Drew Thompson Scholarships (2019, 2020)",
        "The Provost's Scholar Award (Graduation)",
        "6t5 Scholarship (2018)"
      ]
    }
  ],

  // Example project:
  // { title: "Project title", organization: "Lab or institution", period: "2024–2025",
  //   description: "The research question, your contribution, and what you found.",
  //   tags: ["Method", "Research area"], links: [{ label: "Project", url: "https://..." }] }
  projects: [],

  // Preserve Conor’s supplied wording; use the latest supplied titles and dates.
  // Use date ranges instead of durations so entries do not become outdated.
  // Optional fields: employmentType, description, highlights, links.
  experience: [
    {
      role: "Research Data Analyst",
      organization: "Stanford Medicine",
      logo: "assets/logos/stanford-medicine.png",
      employmentType: "Full-time",
      period: "May 2025 – Present",
      location: "Stanford, CA",
      description: "Research Data Analyst lead of multi-million dollar funded 7T fMRI Neurofeedback project at the Brain Stimulation Lab, under Professor Nolan Williams. Helped set up one of three 7T MRI worldwide at Stanford University. Created protocol and set up for complex Neurofeedback experiment studying Treatment Resistant Major Depressive Disorder. Designed and created multi-modal machine learning research to combine clinical, fMRI, and EEG data to answer complex clinical questions regarding a multitude of disorders. Leading research analysis of our trOCD Deep Brain Stimulation (DBS) data."
    },
    {
      role: "Machine Learning (ML) Researcher",
      organization: "Stanford Medicine",
      logo: "assets/logos/stanford-medicine.png",
      employmentType: "Part-time Contract",
      period: "July 2024 – Present",
      location: "Stanford, CA",
      description: "I am publishing my work on understanding the neural correlates of creativity from a continuous task design fMRI study at the Brain Dynamics Lab, under Professor Manish Saggar. I am the first author on this paper utilizing Explainable Machine Learning (XAI) to handle the continuous data framework. Given a continuous task design, XAI and Machine Learning methods were chosen to parse this complicated neural landscape."
    },
    {
      role: "Machine Learning Specialist",
      organization: "Stanford University",
      logo: "assets/logos/stanford-university.png",
      employmentType: "Contract",
      period: "September 2023 – November 2024",
      location: "Stanford, CA",
      description: "I was hired as the external Machine Learning Specialist in the world renowned Sean Wu Lab at the Stanford Medicine Cardiovascular Institute. I am researching, coding, and creating novel machine learning models to predict cell-death across the human body from blood samples. I am working with Medicine postdoc and Ph.D. researchers to create this state-of-the-art research paper."
    },
    {
      role: "L4 Software Engineer, ML",
      organization: "Google",
      logo: "assets/logos/google.png",
      employmentType: "Full-time",
      period: "September 2021 – Present",
      location: "Mountain View, CA",
      description: "I led multiple solo-led projects in the field of Machine Learning for Google App Ads, where I optimized revenue and quality metrics for advertisers with an impact of $50M+ from my contributions. Led, designed, and coded project that reinstated training data for $200M ARR+ traffic from 0-1 which I presented in poster and on stage to all of Google Ads. I worked closely with Google Brain and DeepMind research teams to develop novel methods for production models."
    },
    {
      role: "Software Engineering Intern",
      organization: "Google",
      logo: "assets/logos/google.png",
      employmentType: "Internship",
      period: "May 2020 – August 2020",
      location: "Mountain View, CA",
      description: "I researched machine learning methods, at Youtube Ads, for video content understanding, so that we may provide advertisers with more options. I combined methods in segment-level video understanding with text-based query video summarization so that we may generalize video understanding to unseen classes that achieved comparable performance to the state of the art models."
    },
    {
      role: "Machine Learning Research Assistant",
      organization: "Vector Institute",
      logo: "assets/logos/vector.png",
      period: "October 2018 – May 2020",
      location: "Toronto, ON",
      description: "I performed research on applying BERT to Chemistry in order to create a Deep Learning model to answer a multitude of questions about molecules. I gained experience with BERT, Transformers, NLP, and many other techniques. I developed a Deep Learning Neural Network to diagnose rare Cancer Types. I ran my own project under a mentor at the Vector Institute. Applying many few-shot learning strategies, I built multiple deep learning neural networks. I worked with, among other things, Bayesian Optimization, Generative Adversarial Networks, Word2Vec Skip-Gram encoding, and Variational Autoencoders."
    },
    {
      role: "Risk Management Technology Intern",
      organization: "Raymond James",
      logo: "assets/logos/raymond-james.png",
      period: "June 2019 – August 2019",
      location: "Saint Petersburg, FL",
      description: "I researched ways to improve stress tests and Value at Risk calculations for the bank’s assets using Deep Learning. For my personal project, I successfully created a Variational Autoencoder algorithm that is a more tuned replacement for Monte Carlo methods. I presented this project to multiple executives, including the Chief Risk Officer and Chief Operating Officer of Trading."
    },
    {
      role: "Software Engineer",
      organization: "Bibbit",
      logo: "assets/logos/bibbit.png",
      period: "Jun 2018 – Jul 2019",
      location: "Greater Toronto Area, Canada",
      description: "Full-stack developer. Coded front-end functionality and back-end integration with the SQL database. Structured databases, secured connections, and integrated front and back end to create a fleshed out product. Used HTML5, CSS3, Bootstrap, JavaScript, Node.js, SQL, mySQL, express, and multiple other frameworks. Managed, interviewed, and hired a team of developers."
    },
    {
      role: "Writer",
      organization: "BookRags, Inc.",
      logo: "assets/logos/bookrags.png",
      period: "Jun 2018 – Oct 2018",
      description: "As a writer for BookRags, I read complex narrative works, and construct thought provoking and in-depth analytical guides."
    },
    {
      role: "Head Counselor",
      organization: "Future Stars Camps",
      logo: "assets/logos/future-stars-logo.png",
      period: "Jun 2017 – Aug 2017",
      location: "Morristown, New Jersey",
      description: "Head Counselor in charge of around 20-30 12-13 year old boys; coordinated age-appropriate activities; dealt with conflicts between campers, parents, and counselors."
    },
    {
      role: "Co-founder and CEO",
      organization: "ATC Services",
      logoInitials: "ATC",
      employmentType: "Self-employed",
      period: "2014 – May 2017",
      location: "Morristown, New Jersey",
      description: "Founded this profitable landscaping company and created an advertising campaign as well as provided services to customers and organized and managed employees."
    }
  ],

  // A tool becomes an active link when you add its URL.
  // Static HTML/JS tools can live in tools/; server-based apps need external hosting.
  tools: [
    {
      title: "Brain navigation",
      category: "Interactive tool",
      description: "A place for a brain navigation tool. The application and its details will be added here when available.",
      icon: "brain",
      status: "Coming soon",
      url: "",
      tags: ["Visualization", "Navigation"]
    }
  ]
};
