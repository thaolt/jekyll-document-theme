# frozen_string_literal: true

require_relative "lib/jekyll-document-theme"

Gem::Specification.new do |spec|
  spec.name          = "jekyll-document-theme"
  spec.version       = JekyllDocumentTheme::VERSION
  spec.authors       = [""]
  spec.summary       = "A Jekyll theme for chaptered technical handbooks, with sidebar navigation, search, on-page TOC and copyable code blocks."
  spec.homepage      = ""
  spec.license       = "MIT"

  spec.files         = Dir["_layouts/**/*", "_includes/**/*", "assets/**/*", "lib/**/*.rb", "README.md"]

  spec.add_runtime_dependency "jekyll", ">= 4.0", "< 5.0"
end
