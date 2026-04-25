export const DB_CONTRACT = {
  authProfileTable: "profiles",
  authProfileIdColumn: "id",
  authProfileAuthUserIdColumn: "auth_user_id",
  authProfileRoleColumn: "role",

  roles: {
    regularUser: "regular_user",
    businessOwner: "business_owner",
    admin: "admin",
    superAdmin: "super_admin",
  },

  tables: {
    profiles: "profiles",
    categories: "categories",
    states: "states",
    cities: "cities",
    platformSettings: "platform_settings",

    businesses: "businesses",
    businessMemberships: "business_memberships",
    businessContacts: "business_contacts",
    businessHours: "business_hours",

    mediaAssets: "media_assets",

    reviews: "reviews",
    complaints: "complaints",
    quoteRequests: "quote_requests",
    quoteResponses: "quote_responses",

    moderationActions: "moderation_actions",
    auditLogs: "audit_logs",
  },

  rpcs: {
    searchBusinessDirectory: "search_business_directory",
    getBusinessPublicProfile: "get_business_public_profile",
  },
};