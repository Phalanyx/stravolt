class HomeController < ApplicationController
  layout "landing"

  def index
    @landing_props = {
      signedIn: user_signed_in?,
      rootPath: root_path,
      signUpPath: new_user_registration_path,
      signInPath: new_user_session_path,
      dashboardPath: dashboard_path,
      privacyPath: privacy_path,
      termsPath: terms_path,
      siteUrl: request.base_url,
      year: Date.current.year
    }
  end
end
