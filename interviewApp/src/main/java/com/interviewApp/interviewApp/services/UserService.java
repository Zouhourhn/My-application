package com.interviewApp.interviewApp.services;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.interviewApp.interviewApp.authentication.RegisterRequest;
import com.interviewApp.interviewApp.dtos.AddUserRequest;
import com.interviewApp.interviewApp.dtos.UpdateProfileRequest;
import com.interviewApp.interviewApp.dtos.UserDto;
import com.interviewApp.interviewApp.entities.Category;
import com.interviewApp.interviewApp.entities.Profile;
import com.interviewApp.interviewApp.entities.User;
import com.interviewApp.interviewApp.exception.EntityNotFoundException;
import com.interviewApp.interviewApp.exception.InvalidEntityException;
import com.interviewApp.interviewApp.repository.CategoryRepository;
import com.interviewApp.interviewApp.repository.UserRepository;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestAttributes;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;

@Service
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class UserService {

    private static final String UPLOAD_DIR = "uploads/";

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;
    @Autowired
    private CategoryRepository  categoryRepository;

    public User findByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    //hepler method
    public User findUserDtoById(Long id) {
        User user = userRepository.findById(id).orElseThrow(()->new EntityNotFoundException("User with this id not found"));
        return user;
    }

    public UserDto findById(Long id) {
        return UserDto.fromEntity(findUserDtoById(id));
    }

    public UpdateProfileRequest updateUserProfile(Long id,  UpdateProfileRequest updateProfileRequest) {
        User user = userRepository.findById(id).orElseThrow(()->new EntityNotFoundException("User with this id not found"));
        user.setFirstName(updateProfileRequest.getFirstName());
        user.setLastName(updateProfileRequest.getLastName());
        Profile profile = user.getProfile();
        profile.setAddress(updateProfileRequest.getAddress());
        profile.setPhone(updateProfileRequest.getPhone());
        profile.setPresentation(updateProfileRequest.getPresentation());
        user.setProfile(profile);
        userRepository.save(user);
        return updateProfileRequest;
    }

    public UserDto enableUser(Long id){
        User user = userRepository.findById(id).orElseThrow(()->new EntityNotFoundException("User with this id not found"));
        user.setEnabled(!user.isEnabled());
        userRepository.save(user);
        return UserDto.fromEntity(user);
    }

    public List<UserDto> findAllUsers(String roles){
        if(roles == null){
            return userRepository.findAll().stream().map(UserDto::fromEntity).toList();
        }
        return userRepository.findAllByRole("ROLE_" + roles).stream().map(UserDto::fromEntity).toList();
    }

    public String save(String jsonUser, MultipartFile image) {
//        if (userRepository.findByEmail(request.getEmail()) != null) {
//            throw new InvalidEntityException("This email is already in use");
//        }
        UserDto user = create(jsonUser, image);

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
        userAccount.setRoles("ROLE_" + request.getRoles());
        userAccount.setEnabled(true);
        userAccount.setPassword(passwordEncoder.encode(request.getPassword()));
        userRepository.save(userAccount);
        return userAccount;
    }

    public List<User> findAllDisabledUsers(String roles) {
        return userRepository.findAllDisabled(roles);
    }

    public UserDto create(String userJson, MultipartFile image) {
        try {
            // Convert JSON string into AddUserRequest object
            ObjectMapper mapper = new ObjectMapper();
            AddUserRequest mappedUser = mapper.readValue(userJson, AddUserRequest.class);

            // Ensure upload directory exists
            File uploadDir = new File(UPLOAD_DIR);
            if (!uploadDir.exists()) {
                uploadDir.mkdirs();
            }

            // Save image file locally
            String fileName = System.currentTimeMillis() + "_" + image.getOriginalFilename();
            Path path = Paths.get(UPLOAD_DIR + fileName);
            Files.write(path, image.getBytes());

            User user = new User();
            user.setFirstName(mappedUser.getFirstName());
            user.setLastName(mappedUser.getLastName());
            user.setEmail(mappedUser.getEmail());
            user.setPassword(passwordEncoder.encode(mappedUser.getPassword()));
            Profile profile = new Profile();
            profile.setAddress(mappedUser.getAddress());
            profile.setPhone(mappedUser.getPhone());
            profile.setPresentation(mappedUser.getPresentation());
            user.setProfile(profile);
            user.setRoles("ROLE_" + mappedUser.getRoles());
            user.setImage(fileName);
            userRepository.save(user);
            return UserDto.fromEntity(user);
        }catch(Exception e) {
        throw new InvalidEntityException(e.getMessage());
        }

    }
}
