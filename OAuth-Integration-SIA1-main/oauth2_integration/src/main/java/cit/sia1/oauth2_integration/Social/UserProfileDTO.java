package cit.sia1.oauth2_integration.Social;

public class UserProfileDTO {
    private String name;
    private String email;
    private String picture;
    private String bio; // new field

    public UserProfileDTO(String name, String email, String picture) {
        this(name, email, picture, "");
    }

    public UserProfileDTO(String name, String email, String picture, String bio) {
        this.name = name;
        this.email = email;
        this.picture = picture;
        this.bio = bio;
    }

    public String getName() { return name; }
    public String getEmail() { return email; }
    public String getPicture() { return picture; }
    public String getBio() { return bio; } // getter for bio

    public void setName(String name) { this.name = name; }
    public void setEmail(String email) { this.email = email; }
    public void setPicture(String picture) { this.picture = picture; }
    public void setBio(String bio) { this.bio = bio; } // setter for bio
}
