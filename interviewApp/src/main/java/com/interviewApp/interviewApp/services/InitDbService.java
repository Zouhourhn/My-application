package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.authentication.RegisterRequest;
import com.interviewApp.interviewApp.entities.Category;
import com.interviewApp.interviewApp.entities.Profile;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.repository.CategoryRepository;
import com.interviewApp.interviewApp.repository.OffreRepository;
import com.interviewApp.interviewApp.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
public class InitDbService {
    @Autowired
    private UserService userService;
    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private CategoryRepository  categoryRepository;
    @Autowired
    private OffreRepository offreRepository;

    public void initOffres(){
        offreRepository.deleteAll();
    }
    public void initDb(){
        initOffres();
        initUserAccount();
        initRecruteurAccount();
        initAdminAccount();
        initCategories();
    }

    public void initCategories(){
        System.out.println("init categories...");
        categoryRepository.deleteAll();
        List<String> categoryNames = List.of("DevOps", "Developpement", "Cloud", "Testing");

        for (String name : categoryNames) {
            Category category = new Category();
            category.setTitle(name);
            categoryRepository.save(category);
        }
    }
    public void initAdminAccount(){
        if(userRepository.findByEmail("admin@mail.com") == null){
            User user = new User();
            user.setFirstName("Admin");
            user.setLastName("Admin");
            user.setEmail("admin@mail.com");
            user.setPassword(passwordEncoder.encode("password"));
            user.setRoles("ROLE_ADMIN");
            user.setEnabled(true);
            Profile profile = new Profile();
            profile.setPresentation("Admin");
            profile.setImage("Admin");
            profile.setPhone("9999999");
            profile.setAddress("Admin address");
            user.setProfile(profile);
            userRepository.save(user);
            System.out.println("Admin Account initialized successfully ...");
            System.out.println("Admin email : admin@mail.com");
            System.out.println("Admin password : password");
        }
    }
    public void initUserAccount(){
        if(userRepository.findByEmail("user@mail.com") == null){
            User user = new User();
            user.setFirstName("user");
            user.setLastName("user");
            user.setEmail("user@mail.com");
            user.setPassword(passwordEncoder.encode("password"));
            user.setRoles("ROLE_USER");
            user.setEnabled(true);
            Profile profile = new Profile();
            profile.setPresentation("User");
            profile.setImage("User");
            profile.setPhone("9999999");
            profile.setAddress("User address");
            user.setProfile(profile);
            userRepository.save(user);
            System.out.println("User Account initialized successfully ...");
            System.out.println("User email : user@mail.com");
            System.out.println("User password : password");
        }
        if(userRepository.findByEmail("ala@mail.com") == null){
            User user = new User();
            user.setFirstName("ala");
            user.setLastName("ala");
            user.setEmail("ala@mail.com");
            user.setPassword(passwordEncoder.encode("password"));
            user.setRoles("ROLE_USER");
            user.setEnabled(true);
            Profile profile = new Profile();
            profile.setPresentation("User");
            profile.setImage("User");
            profile.setPhone("9999999");
            profile.setAddress("User address");
            user.setProfile(profile);
            userRepository.save(user);
            System.out.println("User Account initialized successfully ...");
            System.out.println("User email : uala@mail.com");
            System.out.println("User password : password");
        }
        if(userRepository.findByEmail("john@mail.com") == null){
            User user = new User();
            user.setFirstName("jonh");
            user.setLastName("doe");
            user.setEmail("john@mail.com");
            user.setPassword(passwordEncoder.encode("password"));
            user.setRoles("ROLE_USER");
            user.setEnabled(true);
            Profile profile = new Profile();
            profile.setPresentation("User");
            profile.setImage("User");
            profile.setPhone("9999999");
            profile.setAddress("User address");
            user.setProfile(profile);
            userRepository.save(user);
            System.out.println("User Account initialized successfully ...");
            System.out.println("User email : john@mail.com");
            System.out.println("User password : password");
        }
    }
    public void initRecruteurAccount(){
        if(userRepository.findByEmail("recruteur@mail.com") == null){
            User user = new User();
            user.setFirstName("recruteur");
            user.setLastName("recruteur");
            user.setEmail("recruteur@mail.com");
            user.setPassword(passwordEncoder.encode("password"));
            user.setRoles("ROLE_RECRUTEUR");
            user.setEnabled(true);
            Profile profile = new Profile();
            profile.setPresentation("Recruteur");
            profile.setImage("Recruteur");
            profile.setPhone("9999999");
            profile.setAddress("recruteur address");
            user.setProfile(profile);
            userRepository.save(user);
            System.out.println("Recruteur Account initialized successfully ...");
            System.out.println("Recruteur email : recruteur@mail.com");
            System.out.println("Recruteur password : password");
        }
    }
}
