require "rails_helper"

RSpec.describe "Marketing pages", type: :request do
  describe "GET /" do
    it "renders the landing page with server rendered content" do
      get root_path

      expect(response).to have_http_status(:ok)
      expect(response.body).to include("Your Tesla, live.")
      expect(response.body).to include("Connect your Tesla")
      expect(response.body).to include("Official Tesla Fleet API")
      expect(response.body).to include("FAQPage")
    end
  end

  describe "GET /privacy" do
    it "renders the privacy page" do
      get privacy_path

      expect(response).to have_http_status(:ok)
      expect(response.body).to include("Privacy")
      expect(response.body).to include("The Tesla connection")
    end
  end

  describe "GET /terms" do
    it "renders the terms page" do
      get terms_path

      expect(response).to have_http_status(:ok)
      expect(response.body).to include("Terms of use")
      expect(response.body).to include("Tesla's terms")
    end
  end
end
