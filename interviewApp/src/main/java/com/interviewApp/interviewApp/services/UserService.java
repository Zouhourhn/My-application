package com.interviewApp.interviewApp.services;

import com.interviewApp.interviewApp.authentication.RegisterRequest;
import com.interviewApp.interviewApp.entities.Profile;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.exception.InvalidEntityException;
import com.interviewApp.interviewApp.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public String save(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()) != null) {
            throw new InvalidEntityException("This email is already in use");
        }
        User user = saveNewUser(request);

//        Confirmation confirmation = confirmationService.create(user.getId());
//        emailService.sendActivationMail(user.getFirstName(), user.getEmail(), confirmation.getToken());
        return "Account created successfully, please check your email for activation link";
    }

    private User saveNewUser(RegisterRequest request) {
        User userAccount = new User();
        Profile profile = new Profile();

        profile.setPresentation(request.getPresentation());
        profile.setImage("SOMETHING");
        profile.setPhone(request.getPhone());
        profile.setAddress(request.getAddress());

        userAccount.setProfile(profile);
        userAccount.setFirstName(request.getFirstName());
        userAccount.setLastName(request.getLastName());
        userAccount.setEmail(request.getEmail());
        userAccount.setRoles(request.getRole() + "_ROLE");
        userAccount.setEnabled(true);
        userAccount.setPassword(passwordEncoder.encode(request.getPassword()));
        userRepository.save(userAccount);
        return userAccount;
    }
}
