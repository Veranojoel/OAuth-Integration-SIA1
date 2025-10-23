package cit.sia1.oauth2_integration.Social;

public class UserProfileDTO {
    private String name;
    private String email;
    private String picture;

    public UserProfileDTO(String name, String email, String picture) {
        this.name = name;
        this.email = email;
        this.picture = picture;
    }

    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPicture() { return picture; }
}
