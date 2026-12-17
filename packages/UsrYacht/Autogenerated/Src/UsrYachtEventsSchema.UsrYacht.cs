namespace Terrasoft.Configuration
{

	using System;
	using System.Collections.Generic;
	using System.Collections.ObjectModel;
	using System.Globalization;
	using Terrasoft.Common;
	using Terrasoft.Core;
	using Terrasoft.Core.Configuration;

	#region Class: UsrYachtEventsSchema

	/// <exclude/>
	public class UsrYachtEventsSchema : Terrasoft.Core.SourceCodeSchema
	{

		#region Constructors: Public

		public UsrYachtEventsSchema(SourceCodeSchemaManager sourceCodeSchemaManager)
			: base(sourceCodeSchemaManager) {
		}

		public UsrYachtEventsSchema(UsrYachtEventsSchema source)
			: base( source) {
		}

		#endregion

		#region Methods: Protected

		protected override void InitializeProperties() {
			base.InitializeProperties();
			UId = new Guid("be4a2e96-b4cf-45b7-9de6-f7df2d48c761");
			Name = "UsrYachtEvents";
			ParentSchemaUId = new Guid("50e3acc0-26fc-4237-a095-849a1d534bd3");
			CreatedInPackageId = new Guid("3c0a132a-8ecd-4c20-a123-473a30939421");
			ZipBody = new byte[] { 31,139,8,0,0,0,0,0,0,3,221,146,79,107,219,64,16,197,207,49,248,59,12,58,73,96,132,114,200,165,137,3,177,113,75,192,180,37,182,11,165,244,176,94,61,203,91,164,93,177,179,178,235,22,127,247,178,43,255,139,157,208,30,218,75,231,164,157,121,251,27,189,153,37,45,42,112,45,36,104,10,107,5,155,133,75,135,70,47,84,209,88,225,148,209,221,206,207,110,135,136,26,86,186,160,201,134,29,170,219,147,204,233,181,170,50,250,181,154,69,58,210,78,57,5,254,3,73,58,90,65,187,157,242,75,200,110,66,106,172,216,65,195,198,19,185,68,37,222,139,10,212,167,104,198,246,179,144,75,23,37,95,195,149,186,153,151,74,146,44,5,51,133,202,11,12,122,67,3,193,120,161,18,24,173,111,58,210,204,10,214,170,28,180,50,42,167,15,122,34,86,74,23,177,153,127,131,116,196,208,57,108,143,90,220,0,11,99,17,160,15,182,96,66,114,160,29,185,62,230,130,145,30,88,123,8,146,214,250,62,90,40,109,188,19,234,83,220,158,147,86,254,92,154,67,170,74,148,84,91,37,253,108,194,157,244,29,220,116,83,35,31,154,178,169,244,39,81,54,184,219,41,239,99,63,190,143,94,30,157,181,85,11,138,91,206,61,93,103,62,142,54,46,173,248,64,250,200,67,161,37,74,228,212,39,103,27,220,118,59,23,50,118,214,111,191,2,179,40,48,69,85,151,194,249,191,213,88,211,216,72,81,170,31,98,94,98,18,116,113,235,97,198,176,67,163,53,164,127,152,233,19,216,52,86,98,226,140,21,5,122,23,77,124,28,94,70,251,160,162,30,69,23,120,78,195,60,30,121,106,204,64,21,237,41,74,210,169,217,181,79,126,111,129,250,187,68,250,214,216,74,184,248,204,90,143,162,235,44,163,44,203,104,52,123,58,159,179,15,183,180,102,29,252,143,190,75,212,222,226,30,114,166,222,118,59,87,87,126,214,37,227,100,69,119,116,19,246,19,106,255,223,102,198,102,253,175,54,115,243,151,182,242,236,107,219,237,108,127,1,147,12,19,116,95,5,0,0 };
		}

		protected override void InitializeLocalizableStrings() {
			base.InitializeLocalizableStrings();
			SetLocalizableStringsDefInheritance();
			LocalizableStrings.Add(CreateValueIsTooBigLocalizableString());
			LocalizableStrings.Add(CreateValueIsTooLowLocalizableString());
		}

		protected virtual SchemaLocalizableString CreateValueIsTooBigLocalizableString() {
			SchemaLocalizableString localizableString = new SchemaLocalizableString() {
				UId = new Guid("8cb090f8-e3f8-4381-38b9-9e6ed2783823"),
				Name = "ValueIsTooBig",
				CreatedInPackageId = new Guid("3c0a132a-8ecd-4c20-a123-473a30939421"),
				CreatedInSchemaUId = new Guid("be4a2e96-b4cf-45b7-9de6-f7df2d48c761"),
				ModifiedInSchemaUId = new Guid("be4a2e96-b4cf-45b7-9de6-f7df2d48c761")
			};
			return localizableString;
		}

		protected virtual SchemaLocalizableString CreateValueIsTooLowLocalizableString() {
			SchemaLocalizableString localizableString = new SchemaLocalizableString() {
				UId = new Guid("1be62758-1530-7965-971d-f6e7df34fb6b"),
				Name = "ValueIsTooLow",
				CreatedInPackageId = new Guid("3c0a132a-8ecd-4c20-a123-473a30939421"),
				CreatedInSchemaUId = new Guid("be4a2e96-b4cf-45b7-9de6-f7df2d48c761"),
				ModifiedInSchemaUId = new Guid("be4a2e96-b4cf-45b7-9de6-f7df2d48c761")
			};
			return localizableString;
		}

		#endregion

		#region Methods: Public

		public override void GetParentRealUIds(Collection<Guid> realUIds) {
			base.GetParentRealUIds(realUIds);
			realUIds.Add(new Guid("be4a2e96-b4cf-45b7-9de6-f7df2d48c761"));
		}

		#endregion

	}

	#endregion

}

