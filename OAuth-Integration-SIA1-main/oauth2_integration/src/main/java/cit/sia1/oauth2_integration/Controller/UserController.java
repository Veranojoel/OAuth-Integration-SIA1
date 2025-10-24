package cit.sia1.oauth2_integration.Controller;

import cit.sia1.oauth2_integration.Social.ProfileUpdateDTO;
import cit.sia1.oauth2_integration.Social.UserProfileDTO;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;

@RestController
public class UserController {

    @GetMapping("/user")
    public UserProfileDTO user(@AuthenticationPrincipal OAuth2User principal) {
        if (principal == null) {
            return new UserProfileDTO("Anonymous", "No email", "");
        }

        String name = (String) (principal.getAttribute("name") != null
                ? principal.getAttribute("name")
                : principal.getAttribute("login"));

        String email = (String) (principal.getAttribute("email") != null
                ? principal.getAttribute("email")
                : "No email");

        String picture = (String) (principal.getAttribute("picture") != null
                ? principal.getAttribute("picture")
                : principal.getAttribute("avatar_url") != null
                ? principal.getAttribute("avatar_url")
                : "");

        return new UserProfileDTO(name, email, picture);
    }

    @PostMapping("/profile")
    public UserProfileDTO updateProfile(@AuthenticationPrincipal OAuth2User principal,
                                        @RequestBody ProfileUpdateDTO profileUpdate) {
        if (principal == null) {
            throw new RuntimeException("Not authenticated");
        }

        // Map displayName to name, and update bio
        String updatedName = profileUpdate.getDisplayName() != null
                ? profileUpdate.getDisplayName()
                : (String) principal.getAttribute("name");

        String updatedBio = profileUpdate.getBio() != null
                ? profileUpdate.getBio()
                : "";

        String email = (String) principal.getAttribute("email");
        String picture = (String) principal.getAttribute("picture");

        // Return updated DTO
        return new UserProfileDTO(updatedName, email, picture, updatedBio);
    }
}
