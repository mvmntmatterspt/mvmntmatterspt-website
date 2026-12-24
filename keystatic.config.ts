import { config, fields, collection } from "@keystatic/core";

const useGitHubStorage = import.meta.env.PROD;

export default config({
  storage: useGitHubStorage
    ? {
        kind: "github",
        repo: {
          owner: "mvmntmatterspt",
          name: "mvmntmatterspt-website",
        },
      }
    : {
        kind: "local",
      },
  collections: {
    posts: collection({
      label: "Blog Posts",
      slugField: "title",
      path: "src/content/blog/*",
      format: { contentField: "content" },
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        description: fields.text({ label: "Short Description" }),
        content: fields.markdoc({ label: "Content" }),
      },
    }),
    faqs: collection({
      label: "FAQs",
      slugField: "question",
      path: "src/content/faqs/*",
      format: { data: "yaml" },

      schema: {
        question: fields.slug({
          name: { label: "Question" },
        }),

        answer: fields.text({
          label: "Answer",
          multiline: true,
        }),

        category: fields.select({
          label: "Category",
          options: [
            {
              label: "Getting Started",
              value: "getting-started",
            },
            {
              label: "Specialties",
              value: "specialties",
            },
            {
              label: "Payment & Insurance",
              value: "payment-insurance",
            },
            {
              label: "Appointments & Treatment",
              value: "appointments-treatment",
            },
          ],
          defaultValue: "getting-started",
        }),

        order: fields.integer({
          label: "Display Order",
          defaultValue: 1,
        }),
      },
    }),
    services: collection({
      label: "Services",
      slugField: "name",
      path: "src/content/services/*/",
      format: { data: "yaml" },

      schema: {
        name: fields.slug({ name: { label: "Service Name" } }),
        duration: fields.number({ label: "Duration (minutes)" }),
        description: fields.text({ label: "Description", multiline: true }),
        image: fields.image({
          label: "Service Image",
          // The text string path Keystatic writes into the YAML file:
          validation: { isRequired: false },
        }),
        position: fields.text({
          label: "Image Position",
          defaultValue: "50% 50%",
        }),
        price: fields.number({ label: "Service Price" }),
      },
    }),
    testimonials: collection({
      label: "Testimonials",
      slugField: "name",
      path: "src/content/testimonials/*",
      format: { data: "yaml" },

      schema: {
        name: fields.slug({ name: { label: "Person Name" } }),
        relationship: fields.text({ label: "Relationship" }),
        headline: fields.text({
          label: "Headline",
          validation: { isRequired: false },
        }),
        review: fields.text({ label: "Review", multiline: true }),
        continuation: fields.text({
          label: "Remaining Testimonial (Optional)",
          multiline: true,
          description:
            "The remaining portion displayed when a visitor clicks Read more.",
        }),
      },
    }),
  },
});
