Pod::Spec.new do |s|
  s.name           = 'LiDarScannerModule'
  s.version        = '1.0.0'
  s.summary        = 'Native LiDAR scanner module for VisualPanel'
  s.description    = 'Provides access to LiDAR hardware for 3D scanning.'
  s.author         = 'VisualMission'
  s.homepage       = 'https://docs.expo.dev/modules/'
  s.platforms      = { :ios => '13.4' }
  s.source         = { :git => '' }
  s.static_framework = true

  s.dependency 'ExpoModulesCore'

  # Swift overheads
  s.source_files = "**/*.{h,m,swift}"
end
