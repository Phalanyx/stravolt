class Users::RegistrationsController < Devise::RegistrationsController
  layout :layout_for_request

  private

  def layout_for_request
    user_signed_in? ? "dashboard" : "application"
  end
end
