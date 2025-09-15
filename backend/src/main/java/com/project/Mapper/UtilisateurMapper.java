package com.project.Mapper;
import org.modelmapper.ModelMapper;

import com.project.Dto.UtilisateurDTO;
import com.project.Model.User;


public class UtilisateurMapper {
	
	private static final ModelMapper modelMapper= new ModelMapper();

	public static UtilisateurDTO convertToDto(User user)
	{
		return modelMapper.map(user, UtilisateurDTO.class);
	}
	public static User convertToEntity(UtilisateurDTO utilisateurDTO)
	{
		return modelMapper.map(utilisateurDTO, User.class);
	}
	
	
}